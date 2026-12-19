import { describe, expect, test } from "vitest"
import type { MembershipPeriod, RelationToSelectedMember } from "../types/data"
import { applyTimelineSelection } from "./applyTimelineSelection"

function createRow(id: string, { startedAt, endedAt }: MembershipPeriod) {
  return {
    member: { id, name: id, birthday: "2000-01-01" },
    startedAt,
    endedAt,
    membershipDays: 1,
    isMinimumMembershipDays: false,
    isActive: false,
    groupMembershipSummaries: [],
  }
}

function getRelations(rows: { member: { id: string }; relationToSelectedMember: RelationToSelectedMember | null }[]) {
  return rows.map((row) => [row.member.id, row.relationToSelectedMember])
}

function getActiveStates(rows: { member: { id: string }; isActiveOnSelectedDate: boolean | null }[]) {
  return rows.map((row) => [row.member.id, row.isActiveOnSelectedDate])
}

describe("applyTimelineSelection", () => {
  test("メンバーを選んでいない場合は、選択中の行と各行の関係をnullとする", () => {
    const rows = [
      createRow("member-a", { startedAt: "2020-01-01", endedAt: "2020-12-31" }),
      createRow("member-b", { startedAt: "2022-01-01", endedAt: null }),
    ]

    const timeline = applyTimelineSelection(rows, null, null)

    expect(timeline.selectedRow).toBeNull()
    expect(getRelations(timeline.rows)).toEqual([
      ["member-a", null],
      ["member-b", null],
    ])
  })

  test("選んだメンバーの行を選択中の行とし、各行が本人か、在籍期間が重なるかを含める", () => {
    const rows = [
      createRow("before", { startedAt: "2018-01-01", endedAt: "2019-12-31" }),
      createRow("selected", { startedAt: "2020-01-01", endedAt: "2020-12-31" }),
      createRow("overlapping", { startedAt: "2019-06-01", endedAt: "2020-06-30" }),
      createRow("after", { startedAt: "2021-01-01", endedAt: null }),
    ]

    const timeline = applyTimelineSelection(rows, "selected", null)

    expect(timeline.selectedRow).toEqual({ ...rows[1], relationToSelectedMember: "self", isActiveOnSelectedDate: null })
    expect(getRelations(timeline.rows)).toEqual([
      ["before", "notOverlapping"],
      ["selected", "self"],
      ["overlapping", "overlapping"],
      ["after", "notOverlapping"],
    ])
  })

  test("加入日と終了日の両方を含めて判定し、卒業日に加入したメンバーも重なるとみなす", () => {
    const rows = [
      createRow("graduated-on-start-date", { startedAt: "2018-01-01", endedAt: "2020-01-01" }),
      createRow("selected", { startedAt: "2020-01-01", endedAt: "2020-12-31" }),
      createRow("started-on-end-date", { startedAt: "2020-12-31", endedAt: null }),
    ]

    const timeline = applyTimelineSelection(rows, "selected", null)

    expect(getRelations(timeline.rows)).toEqual([
      ["graduated-on-start-date", "overlapping"],
      ["selected", "self"],
      ["started-on-end-date", "overlapping"],
    ])
  })

  test("卒業日のない在籍は、それより後に加入したメンバーと重なる", () => {
    const rows = [
      createRow("selected", { startedAt: "2020-01-01", endedAt: null }),
      createRow("later", { startedAt: "2030-01-01", endedAt: null }),
    ]

    const timeline = applyTimelineSelection(rows, "selected", null)

    expect(getRelations(timeline.rows)).toEqual([
      ["selected", "self"],
      ["later", "overlapping"],
    ])
  })

  test("月単位の加入日は、在籍日数の計算と同じく月末として判定する", () => {
    const rows = [
      createRow("selected", { startedAt: "2019-01-01", endedAt: "2020-01-15" }),
      createRow("monthly", { startedAt: "2020-01", endedAt: null }),
    ]

    const timeline = applyTimelineSelection(rows, "selected", null)

    expect(getRelations(timeline.rows)).toEqual([
      ["selected", "self"],
      ["monthly", "notOverlapping"],
    ])
  })

  test("在籍期間が重なるメンバーの人数を、選んだメンバー本人を除いて数える", () => {
    const rows = [
      createRow("before", { startedAt: "2018-01-01", endedAt: "2019-12-31" }),
      createRow("selected", { startedAt: "2020-01-01", endedAt: "2020-12-31" }),
      createRow("overlapping-a", { startedAt: "2019-06-01", endedAt: "2020-06-30" }),
      createRow("overlapping-b", { startedAt: "2020-06-01", endedAt: null }),
    ]

    expect(applyTimelineSelection(rows, "selected", null).overlappingMemberCount).toBe(2)
    expect(applyTimelineSelection(rows, "before", null).overlappingMemberCount).toBe(1)
  })

  test("メンバーを選んでいない場合は、重なるメンバーの人数をnullとする", () => {
    const rows = [createRow("member-a", { startedAt: "2020-01-01", endedAt: null })]

    expect(applyTimelineSelection(rows, null, null).overlappingMemberCount).toBeNull()
  })

  test("対象の行にいないメンバーは選ばず、各行の関係をnullとする", () => {
    const rows = [createRow("member-a", { startedAt: "2020-01-01", endedAt: "2020-12-31" })]

    const timeline = applyTimelineSelection(rows, "unknown-member", null)

    expect(timeline.selectedRow).toBeNull()
    expect(getRelations(timeline.rows)).toEqual([["member-a", null]])
  })

  test("日付を指定した場合は、各行がその日に在籍していたかを、加入日と終了日の両方を含めて判定する", () => {
    const rows = [
      createRow("ended-before", { startedAt: "2018-01-01", endedAt: "2020-05-09" }),
      createRow("ended-on-date", { startedAt: "2018-01-01", endedAt: "2020-05-10" }),
      createRow("active", { startedAt: "2019-01-01", endedAt: null }),
      createRow("started-on-date", { startedAt: "2020-05-10", endedAt: null }),
      createRow("started-after", { startedAt: "2020-05-11", endedAt: null }),
    ]

    const timeline = applyTimelineSelection(rows, null, new Date(2020, 4, 10))

    expect(timeline.selectedDate).toEqual(new Date(2020, 4, 10))
    expect(getActiveStates(timeline.rows)).toEqual([
      ["ended-before", false],
      ["ended-on-date", true],
      ["active", true],
      ["started-on-date", true],
      ["started-after", false],
    ])
    expect(timeline.activeMemberCountOnSelectedDate).toBe(3)
  })

  test("指定日の在籍も、月単位の加入日は月末として判定する", () => {
    const rows = [createRow("monthly", { startedAt: "2020-01", endedAt: null })]

    expect(getActiveStates(applyTimelineSelection(rows, null, new Date(2020, 0, 30)).rows)).toEqual([["monthly", false]])
    expect(getActiveStates(applyTimelineSelection(rows, null, new Date(2020, 0, 31)).rows)).toEqual([["monthly", true]])
  })

  test("日付を指定していない場合は、指定日と、指定日の在籍・人数をnullとする", () => {
    const timeline = applyTimelineSelection([createRow("member-a", { startedAt: "2020-01-01", endedAt: null })], null, null)

    expect(timeline.selectedDate).toBeNull()
    expect(getActiveStates(timeline.rows)).toEqual([["member-a", null]])
    expect(timeline.activeMemberCountOnSelectedDate).toBeNull()
  })

  test("メンバーと日付の両方を指定した場合は、メンバーの選択を残して指定日をなくす", () => {
    const rows = [createRow("member-a", { startedAt: "2020-01-01", endedAt: null })]

    const timeline = applyTimelineSelection(rows, "member-a", new Date(2020, 4, 10))

    expect(timeline.selectedRow?.member.id).toBe("member-a")
    expect(timeline.selectedDate).toBeNull()
    expect(getActiveStates(timeline.rows)).toEqual([["member-a", null]])
  })

  test("対象の行にいないメンバーと日付の両方を指定した場合は、選べるメンバーがいないため指定日を残す", () => {
    const rows = [createRow("member-a", { startedAt: "2020-01-01", endedAt: null })]

    const timeline = applyTimelineSelection(rows, "unknown-member", new Date(2020, 4, 10))

    expect(timeline.selectedRow).toBeNull()
    expect(timeline.selectedDate).toEqual(new Date(2020, 4, 10))
  })
})
