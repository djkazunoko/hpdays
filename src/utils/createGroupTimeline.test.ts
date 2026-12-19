import { describe, expect, test } from "vitest"
import type { Group, GroupMembership, Member } from "../types/data"
import { createGroupTimeline } from "./createGroupTimeline"

const groups: Group[] = [
  { id: "morningmusume", name: "モーニング娘。" },
  { id: "angerme", name: "アンジュルム" },
]

describe("createGroupTimeline", () => {
  test("グループに在籍した人を加入日の古い順に並べ、同じ日に加入した人は年上から並べる", () => {
    const members: Member[] = [
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
      { id: "ikuta-erina", name: "生田衣梨奈", birthday: "1997-07-07" },
      { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" },
      { id: "takahashi-ai", name: "高橋愛", birthday: "1986-09-14" },
    ]

    const memberships: GroupMembership[] = [
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
      { memberId: "ikuta-erina", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2025-07-08" },
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
      { memberId: "takahashi-ai", groupId: "morningmusume", startedAt: "2001-08-26", endedAt: "2011-09-30" },
    ]

    const { rows } = createGroupTimeline("morningmusume", members, groups, memberships, null, null, new Date(2026, 8, 10))

    expect(rows.map((row) => row.member.id)).toEqual([
      "takahashi-ai",
      "fukumura-mizuki",
      "ikuta-erina",
      "yamazaki-mei",
    ])
  })

  test("ほかのグループの在籍は含めない", () => {
    const members: Member[] = [
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
      { id: "kawamura-ayano", name: "川村文乃", birthday: "1999-07-07" },
    ]

    const memberships: GroupMembership[] = [
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
      { memberId: "kawamura-ayano", groupId: "angerme", startedAt: "2017-06-26", endedAt: "2024-11-28" },
    ]

    const { rows } = createGroupTimeline("morningmusume", members, groups, memberships, null, null, new Date(2026, 8, 10))

    expect(rows.map((row) => row.member.id)).toEqual(["yamazaki-mei"])
  })

  test("在籍期間を行の期間とし、グループ在籍として同じ期間と日数を含める", () => {
    const fukumuraMizuki: Member = { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" }
    const memberships: GroupMembership[] = [
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
    ]

    expect(createGroupTimeline("morningmusume", [fukumuraMizuki], groups, memberships, null, null, new Date(2026, 8, 10)).rows).toEqual([
      {
        member: fukumuraMizuki,
        startedAt: "2011-01-02",
        endedAt: "2023-11-29",
        membershipDays: 4715,
        isMinimumMembershipDays: false,
        isActive: false,
        groupMembershipSummaries: [{
          group: { id: "morningmusume", name: "モーニング娘。" },
          startedAt: "2011-01-02",
          endedAt: "2023-11-29",
          membershipDays: 4715,
          isMinimumMembershipDays: false,
          isActive: false,
        }],
        relationToSelectedMember: null,
        isActiveOnSelectedDate: null,
      },
    ])
  })

  test("選んだメンバーとグループ在籍期間が重なるかを含める", () => {
    const members: Member[] = [
      { id: "takahashi-ai", name: "高橋愛", birthday: "1986-09-14" },
      { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" },
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
    ]
    const memberships: GroupMembership[] = [
      { memberId: "takahashi-ai", groupId: "morningmusume", startedAt: "2001-08-26", endedAt: "2011-09-30" },
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
    ]

    const { rows, selectedRow } = createGroupTimeline("morningmusume", members, groups, memberships, "takahashi-ai", null, new Date(2026, 8, 10))

    expect(selectedRow?.member.id).toBe("takahashi-ai")
    expect(rows.map((row) => [row.member.id, row.relationToSelectedMember])).toEqual([
      ["takahashi-ai", "self"],
      ["fukumura-mizuki", "overlapping"],
      ["yamazaki-mei", "notOverlapping"],
    ])
  })

  test("ほかのグループのメンバーは選ばない", () => {
    const members: Member[] = [
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
      { id: "kawamura-ayano", name: "川村文乃", birthday: "1999-07-07" },
    ]
    const memberships: GroupMembership[] = [
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
      { memberId: "kawamura-ayano", groupId: "angerme", startedAt: "2017-06-26", endedAt: "2024-11-28" },
    ]

    const { selectedRow } = createGroupTimeline("morningmusume", members, groups, memberships, "kawamura-ayano", null, new Date(2026, 8, 10))

    expect(selectedRow).toBeNull()
  })

  test("今日時点で現役かどうかを含める。卒業日当日は現役とし、翌日からOGとする", () => {
    const fukumuraMizuki: Member = { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" }
    const memberships: GroupMembership[] = [
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
    ]

    const [rowOnEndDate] = createGroupTimeline("morningmusume", [fukumuraMizuki], groups, memberships, null, null, new Date(2023, 10, 29)).rows
    const [rowAfterEndDate] = createGroupTimeline("morningmusume", [fukumuraMizuki], groups, memberships, null, null, new Date(2023, 10, 30)).rows

    expect(rowOnEndDate.isActive).toBe(true)
    expect(rowAfterEndDate.isActive).toBe(false)
  })

  test("卒業日のない在籍は現役とする", () => {
    const yamazakiMei: Member = { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" }
    const memberships: GroupMembership[] = [
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
    ]

    const [row] = createGroupTimeline("morningmusume", [yamazakiMei], groups, memberships, null, null, new Date(2026, 8, 10)).rows

    expect(row.isActive).toBe(true)
  })

  test("指定日にグループに在籍していたかを含める", () => {
    const members: Member[] = [
      { id: "takahashi-ai", name: "高橋愛", birthday: "1986-09-14" },
      { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" },
    ]
    const memberships: GroupMembership[] = [
      { memberId: "takahashi-ai", groupId: "morningmusume", startedAt: "2001-08-26", endedAt: "2011-09-30" },
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
    ]

    const { rows, selectedDate } = createGroupTimeline("morningmusume", members, groups, memberships, null, new Date(2010, 0, 1), new Date(2026, 8, 10))

    expect(selectedDate).toEqual(new Date(2010, 0, 1))
    expect(rows.map((row) => [row.member.id, row.isActiveOnSelectedDate])).toEqual([["takahashi-ai", true], ["fukumura-mizuki", false]])
  })

  test("グループ在籍データに対応するメンバーが存在しない場合はエラーになる", () => {
    const memberships: GroupMembership[] = [
      { memberId: "ikuta-erina", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2025-07-08" },
    ]

    expect(() => createGroupTimeline("morningmusume", [], groups, memberships, null, null)).toThrow("Member not found: ikuta-erina")
  })
})
