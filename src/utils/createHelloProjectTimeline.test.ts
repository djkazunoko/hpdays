import { describe, expect, test } from "vitest"
import type { Group, GroupMembership, Member, TraineeMembership } from "../types/data"
import { createHelloProjectTimeline } from "./createHelloProjectTimeline"

const groups: Group[] = [
  { id: "morningmusume", name: "モーニング娘。" },
  { id: "angerme", name: "アンジュルム" },
]

describe("createHelloProjectTimeline", () => {
  test("グループに在籍した人をH!P加入日の古い順に並べ、同じ日に加入した人は年上から並べる", () => {
    const members: Member[] = [
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
      { id: "ikuta-erina", name: "生田衣梨奈", birthday: "1997-07-07" },
      { id: "suzuki-kanon", name: "鈴木香音", birthday: "1998-08-05" },
      { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" },
    ]
    const groupMemberships: GroupMembership[] = [
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
      { memberId: "ikuta-erina", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2025-07-08" },
      { memberId: "suzuki-kanon", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2016-05-31" },
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
    ]
    // 譜久村聖は研修生加入日がH!P加入日になるため、グループ加入日が同じ生田衣梨奈・鈴木香音より前に並ぶ。
    const traineeMemberships: TraineeMembership[] = [{ memberId: "fukumura-mizuki", startedAt: "2008-06-22" }]

    const { rows } = createHelloProjectTimeline(members, groups, groupMemberships, traineeMemberships, null, null, new Date(2026, 8, 10))

    expect(rows.map((row) => row.member.id)).toEqual([
      "fukumura-mizuki",
      "ikuta-erina",
      "suzuki-kanon",
      "yamazaki-mei",
    ])
  })

  test("月単位のH!P加入日は、在籍日数の計算と同じく月末として並べる", () => {
    const members: Member[] = [
      { id: "monthly-trainee-member", name: "研修生歴のあるメンバー", birthday: "2000-01-01" },
      { id: "group-member", name: "グループのメンバー", birthday: "2000-01-01" },
    ]
    const groupMemberships: GroupMembership[] = [
      { memberId: "monthly-trainee-member", groupId: "morningmusume", startedAt: "2021-01-01", endedAt: null },
      { memberId: "group-member", groupId: "morningmusume", startedAt: "2020-01-15", endedAt: null },
    ]
    const traineeMemberships: TraineeMembership[] = [{ memberId: "monthly-trainee-member", startedAt: "2020-01" }]

    const { rows } = createHelloProjectTimeline(members, groups, groupMemberships, traineeMemberships, null, null, new Date(2026, 8, 10))

    expect(rows.map((row) => row.member.id)).toEqual(["group-member", "monthly-trainee-member"])
  })

  test("グループ在籍のないメンバーは含めない", () => {
    const members: Member[] = [
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
      { id: "no-group-member", name: "グループ在籍のないメンバー", birthday: "2000-01-01" },
    ]
    const groupMemberships: GroupMembership[] = [
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
    ]

    const { rows } = createHelloProjectTimeline(members, groups, groupMemberships, [], null, null, new Date(2026, 8, 10))

    expect(rows.map((row) => row.member.id)).toEqual(["yamazaki-mei"])
  })

  test("H!P在籍期間を行の期間とし、グループ在籍を含める", () => {
    const fukumuraMizuki: Member = { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" }
    const groupMemberships: GroupMembership[] = [
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
    ]
    const traineeMemberships: TraineeMembership[] = [{ memberId: "fukumura-mizuki", startedAt: "2008-06-22" }]

    // 行の期間は研修生加入日から始まり、グループ在籍期間はグループ加入日から始まる。
    expect(createHelloProjectTimeline([fukumuraMizuki], groups, groupMemberships, traineeMemberships, null, null, new Date(2026, 8, 10)).rows).toEqual([
      {
        member: fukumuraMizuki,
        startedAt: "2008-06-22",
        endedAt: "2023-11-29",
        membershipDays: 5639,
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

  test("複数のグループに在籍した場合は、グループ在籍を加入日の古い順に並べる", () => {
    const member: Member = { id: "multi-group-member", name: "複数グループのメンバー", birthday: "2000-01-01" }
    const groupMemberships: GroupMembership[] = [
      { memberId: "multi-group-member", groupId: "angerme", startedAt: "2022-01-01", endedAt: "2024-12-31" },
      { memberId: "multi-group-member", groupId: "morningmusume", startedAt: "2020-01-01", endedAt: "2021-06-30" },
    ]

    const [row] = createHelloProjectTimeline([member], groups, groupMemberships, [], null, null, new Date(2026, 8, 10)).rows

    expect(row.groupMembershipSummaries.map(({ group, startedAt }) => [group.name, startedAt])).toEqual([
      ["モーニング娘。", "2020-01-01"],
      ["アンジュルム", "2022-01-01"],
    ])
  })

  test("現役かどうかはH!P在籍期間で判定し、H!P卒業日の明示値も反映する", () => {
    const nakazawaYuko: Member = {
      id: "nakazawa-yuko",
      name: "中澤裕子",
      birthday: "1973-06-19",
      helloProjectEndedAt: "2009-03-31",
    }
    const groupMemberships: GroupMembership[] = [
      { memberId: "nakazawa-yuko", groupId: "morningmusume", startedAt: "1997-09-14", endedAt: "2001-04-15" },
    ]

    const [rowOnHelloProjectEndDate] = createHelloProjectTimeline([nakazawaYuko], groups, groupMemberships, [], null, null, new Date(2009, 2, 31)).rows
    const [rowAfterHelloProjectEndDate] = createHelloProjectTimeline([nakazawaYuko], groups, groupMemberships, [], null, null, new Date(2009, 3, 1)).rows

    expect(rowOnHelloProjectEndDate).toMatchObject({ startedAt: "1997-09-14", endedAt: "2009-03-31", isActive: true })
    expect(rowAfterHelloProjectEndDate.isActive).toBe(false)
  })

  test("選んだメンバーとH!P在籍期間が重なるかを含める", () => {
    const members: Member[] = [
      { id: "nakazawa-yuko", name: "中澤裕子", birthday: "1973-06-19", helloProjectEndedAt: "2009-03-31" },
      { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" },
      { id: "yamazaki-mei", name: "山﨑愛生", birthday: "2005-06-28" },
    ]
    const groupMemberships: GroupMembership[] = [
      { memberId: "nakazawa-yuko", groupId: "morningmusume", startedAt: "1997-09-14", endedAt: "2001-04-15" },
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
      { memberId: "yamazaki-mei", groupId: "morningmusume", startedAt: "2019-06-22", endedAt: null },
    ]
    // 中澤裕子のグループ在籍とは重ならないが、H!P在籍期間は譜久村聖の研修生加入日と重なる。
    const traineeMemberships: TraineeMembership[] = [{ memberId: "fukumura-mizuki", startedAt: "2008-06-22" }]

    const { rows, selectedRow } = createHelloProjectTimeline(members, groups, groupMemberships, traineeMemberships, "nakazawa-yuko", null, new Date(2026, 8, 10))

    expect(selectedRow?.member.id).toBe("nakazawa-yuko")
    expect(rows.map((row) => [row.member.id, row.relationToSelectedMember])).toEqual([
      ["nakazawa-yuko", "self"],
      ["fukumura-mizuki", "overlapping"],
      ["yamazaki-mei", "notOverlapping"],
    ])
  })

  test("指定日にH!Pに在籍していたかを含める", () => {
    const members: Member[] = [
      { id: "nakazawa-yuko", name: "中澤裕子", birthday: "1973-06-19", helloProjectEndedAt: "2009-03-31" },
      { id: "fukumura-mizuki", name: "譜久村聖", birthday: "1996-10-30" },
    ]
    const groupMemberships: GroupMembership[] = [
      { memberId: "nakazawa-yuko", groupId: "morningmusume", startedAt: "1997-09-14", endedAt: "2001-04-15" },
      { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" },
    ]
    // 譜久村聖は指定日にはグループに加入していないが、研修生としてHello! Projectに在籍している。
    const traineeMemberships: TraineeMembership[] = [{ memberId: "fukumura-mizuki", startedAt: "2008-06-22" }]

    const { rows, selectedDate } = createHelloProjectTimeline(members, groups, groupMemberships, traineeMemberships, null, new Date(2010, 0, 1), new Date(2026, 8, 10))

    expect(selectedDate).toEqual(new Date(2010, 0, 1))
    expect(rows.map((row) => [row.member.id, row.isActiveOnSelectedDate])).toEqual([["nakazawa-yuko", false], ["fukumura-mizuki", true]])
  })

  test("グループ在籍データに対応するメンバーが存在しない場合はエラーになる", () => {
    const groupMemberships: GroupMembership[] = [
      { memberId: "ikuta-erina", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2025-07-08" },
    ]

    expect(() => createHelloProjectTimeline([], groups, groupMemberships, [], null, null)).toThrow("Member not found: ikuta-erina")
  })
})
