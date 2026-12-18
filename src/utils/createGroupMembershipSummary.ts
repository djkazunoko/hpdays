import type { Group, GroupMembership, GroupMembershipSummary } from "../types/data"
import { createMembershipSummary } from "./createMembershipSummary"

// グループ在籍に、グループとcurrentDate時点の在籍日数・現役かどうかを加える。
export function createGroupMembershipSummary(
  groupMembership: GroupMembership,
  groups: Group[],
  currentDate: Date,
): GroupMembershipSummary {
  const group = groups.find((group) => group.id === groupMembership.groupId)
  if (!group) throw new Error(`Group not found: ${groupMembership.groupId}`)

  return { group, ...createMembershipSummary(groupMembership, currentDate) }
}
