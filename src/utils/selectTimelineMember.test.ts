import { describe, expect, test } from "vitest"
import type { MembershipPeriod, RelationToSelectedMember } from "../types/data"
import { selectTimelineMember } from "./selectTimelineMember"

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

describe("selectTimelineMember", () => {
  test("メンバーを選んでいない場合は、選択中の行と各行の関係をnullとする", () => {
    const rows = [
      createRow("member-a", { startedAt: "2020-01-01", endedAt: "2020-12-31" }),
      createRow("member-b", { startedAt: "2022-01-01", endedAt: null }),
    ]

    const timeline = selectTimelineMember(rows, null)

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

    const timeline = selectTimelineMember(rows, "selected")

    expect(timeline.selectedRow).toEqual({ ...rows[1], relationToSelectedMember: "self" })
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

    const timeline = selectTimelineMember(rows, "selected")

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

    const timeline = selectTimelineMember(rows, "selected")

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

    const timeline = selectTimelineMember(rows, "selected")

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

    expect(selectTimelineMember(rows, "selected").overlappingMemberCount).toBe(2)
    expect(selectTimelineMember(rows, "before").overlappingMemberCount).toBe(1)
  })

  test("メンバーを選んでいない場合は、重なるメンバーの人数をnullとする", () => {
    const rows = [createRow("member-a", { startedAt: "2020-01-01", endedAt: null })]

    expect(selectTimelineMember(rows, null).overlappingMemberCount).toBeNull()
  })

  test("対象の行にいないメンバーは選ばず、各行の関係をnullとする", () => {
    const rows = [createRow("member-a", { startedAt: "2020-01-01", endedAt: "2020-12-31" })]

    const timeline = selectTimelineMember(rows, "unknown-member")

    expect(timeline.selectedRow).toBeNull()
    expect(getRelations(timeline.rows)).toEqual([["member-a", null]])
  })
})
