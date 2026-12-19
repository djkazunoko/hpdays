import type { Group, GroupMembership, Member, Timeline } from "../types/data"
import { createGroupMembershipSummary } from "./createGroupMembershipSummary"
import { applyTimelineSelection } from "./applyTimelineSelection"

// グループに在籍した人を1人1行にする。加入日の古い順に並べ、同じ日に加入した人は年上から並べる。
// メンバーを選んだ場合は、各行がその本人か、グループ在籍期間が重なるかを含める。
// 日付を指定した場合は、各行がその日に在籍していたかを含める。両方を指定した場合は、メンバーの選択を優先する。
export function createGroupTimeline(
  groupId: string,
  members: Member[],
  groups: Group[],
  groupMemberships: GroupMembership[],
  requestedMemberId: string | null,
  requestedDate: Date | null,
  currentDate = new Date(),
): Timeline {
  const rows = groupMemberships
    .filter((groupMembership) => groupMembership.groupId === groupId)
    .map((groupMembership) => {
      const member = members.find((member) => member.id === groupMembership.memberId)
      if (!member) throw new Error(`Member not found: ${groupMembership.memberId}`)

      const { group, ...membershipSummary } = createGroupMembershipSummary(groupMembership, groups, currentDate)

      return {
        member,
        ...membershipSummary,
        // グループ別では、バー全体がそのグループの在籍期間になる。
        groupMembershipSummaries: [{ group, ...membershipSummary }],
      }
    })
    .sort((a, b) => a.startedAt.localeCompare(b.startedAt) || a.member.birthday.localeCompare(b.member.birthday))

  return applyTimelineSelection(rows, requestedMemberId, requestedDate)
}
