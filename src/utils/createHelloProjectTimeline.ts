import type { Group, GroupMembership, Member, Timeline, TraineeMembership } from "../types/data"
import { createGroupMembershipSummary } from "./createGroupMembershipSummary"
import { createMembershipSummary } from "./createMembershipSummary"
import { getHelloProjectMembershipPeriod } from "./getHelloProjectMembershipPeriod"
import { parseMembershipDate } from "./parseMembershipDate"
import { applyTimelineSelection } from "./applyTimelineSelection"

// グループに在籍した人を1人1行にし、H!P在籍期間をバーにする。
// H!P加入日の古い順に並べ、同じ日に加入した人は年上から並べる。月単位の加入日は、在籍日数の計算と同じく月末として比べる。
// メンバーを選んだ場合は、各行がその本人か、H!P在籍期間が重なるかを含める。
// 日付を指定した場合は、各行がその日に在籍していたかを含める。両方を指定した場合は、メンバーの選択を優先する。
export function createHelloProjectTimeline(
  members: Member[],
  groups: Group[],
  groupMemberships: GroupMembership[],
  traineeMemberships: TraineeMembership[],
  requestedMemberId: string | null,
  requestedDate: Date | null,
  currentDate = new Date(),
): Timeline {
  const memberIds = [...new Set(groupMemberships.map((groupMembership) => groupMembership.memberId))]

  const rows = memberIds
    .map((memberId) => {
      const member = members.find((member) => member.id === memberId)
      if (!member) throw new Error(`Member not found: ${memberId}`)

      // memberIdsはグループ在籍データから取得しているため、在籍期間は必ず存在する。
      const membershipPeriod = getHelloProjectMembershipPeriod(member, groupMemberships, traineeMemberships)!
      const groupMembershipSummaries = groupMemberships
        .filter((groupMembership) => groupMembership.memberId === memberId)
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt))
        .map((groupMembership) => createGroupMembershipSummary(groupMembership, groups, currentDate))

      return {
        member,
        // グループ在籍ではなくH!P在籍期間で求めるため、H!P卒業日の明示値も反映される。
        ...createMembershipSummary(membershipPeriod, currentDate),
        groupMembershipSummaries,
      }
    })
    .sort((a, b) => (
      parseMembershipDate(a.startedAt).getTime() - parseMembershipDate(b.startedAt).getTime()
      || a.member.birthday.localeCompare(b.member.birthday)
    ))

  return applyTimelineSelection(rows, requestedMemberId, requestedDate)
}
