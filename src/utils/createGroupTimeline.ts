import type { Group, GroupMembership, Member, Timeline } from "../types/data"
import { createGroupMembershipSummary } from "./createGroupMembershipSummary"
import { createMembershipSummary } from "./createMembershipSummary"
import { selectTimelineMember } from "./selectTimelineMember"

// グループに在籍した人を1人1行にする。加入日の古い順に並べ、同じ日に加入した人は年上から並べる。
// メンバーを選んだ場合は、各行がその本人か、グループ在籍期間が重なるかを含める。
export function createGroupTimeline(
  groupId: string,
  members: Member[],
  groups: Group[],
  groupMemberships: GroupMembership[],
  selectedMemberId: string | null,
  currentDate = new Date(),
): Timeline {
  const rows = groupMemberships
    .filter((groupMembership) => groupMembership.groupId === groupId)
    .map((groupMembership) => {
      const member = members.find((member) => member.id === groupMembership.memberId)
      if (!member) throw new Error(`Member not found: ${groupMembership.memberId}`)

      return {
        member,
        ...createMembershipSummary(groupMembership, currentDate),
        // グループ別では、バー全体がそのグループの在籍期間になる。
        groupMembershipSummaries: [createGroupMembershipSummary(groupMembership, groups, currentDate)],
      }
    })
    .sort((a, b) => a.startedAt.localeCompare(b.startedAt) || a.member.birthday.localeCompare(b.member.birthday))

  return selectTimelineMember(rows, selectedMemberId)
}
