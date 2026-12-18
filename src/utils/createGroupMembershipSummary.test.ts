import { describe, expect, test } from "vitest"
import type { Group, GroupMembership } from "../types/data"
import { createGroupMembershipSummary } from "./createGroupMembershipSummary"

const membership: GroupMembership = { memberId: "fukumura-mizuki", groupId: "morningmusume", startedAt: "2011-01-02", endedAt: "2023-11-29" }

describe("createGroupMembershipSummary", () => {
  test("グループ在籍に、グループと基準日時点の在籍日数を加える", () => {
    const morningmusume: Group = { id: "morningmusume", name: "モーニング娘。" }
    const groups: Group[] = [{ id: "angerme", name: "アンジュルム" }, morningmusume]

    expect(createGroupMembershipSummary(membership, groups, new Date(2026, 8, 10))).toEqual({
      group: morningmusume,
      startedAt: "2011-01-02",
      endedAt: "2023-11-29",
      membershipDays: 4715,
      isMinimumMembershipDays: false,
      isActive: false,
    })
  })

  test("グループ在籍データに対応するグループが存在しない場合はエラーになる", () => {
    expect(() => createGroupMembershipSummary(membership, [], new Date(2026, 8, 10))).toThrow("Group not found: morningmusume")
  })
})
