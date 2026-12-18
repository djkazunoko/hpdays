import type { GroupMembership, Member, TimelineRow, TraineeMembership } from "../types/data"
import { getHelloProjectMembershipPeriod } from "./getHelloProjectMembershipPeriod"
import { matchesMembershipStatusFilter } from "./matchesMembershipStatusFilter"
import { parseMembershipDate } from "./parseMembershipDate"

// グループに在籍した人を1人1行にし、H!P在籍期間をバーにする。
// H!P加入日の古い順に並べ、同じ日に加入した人は年上から並べる。月単位の加入日は、在籍日数の計算と同じく月末として比べる。
export function createHelloProjectTimeline(
  members: Member[],
  groupMemberships: GroupMembership[],
  traineeMemberships: TraineeMembership[],
  currentDate = new Date(),
): TimelineRow[] {
  const memberIds = [...new Set(groupMemberships.map((groupMembership) => groupMembership.memberId))]

  return memberIds
    .map((memberId) => {
      const member = members.find((member) => member.id === memberId)
      if (!member) throw new Error(`Member not found: ${memberId}`)

      // memberIdsはグループ在籍データから取得しているため、在籍期間は必ず存在する。
      const membershipPeriod = getHelloProjectMembershipPeriod(member, groupMemberships, traineeMemberships)!
      const groupMembershipPeriods = groupMemberships
        .filter((groupMembership) => groupMembership.memberId === memberId)
        .map(({ startedAt, endedAt }) => ({ startedAt, endedAt }))
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt))

      return {
        member,
        ...membershipPeriod,
        // グループ在籍ではなくH!P在籍期間で判定するため、H!P卒業日の明示値も反映される。
        isActive: matchesMembershipStatusFilter(membershipPeriod, "active", currentDate),
        groupMembershipPeriods,
      }
    })
    .sort((a, b) => (
      parseMembershipDate(a.startedAt).getTime() - parseMembershipDate(b.startedAt).getTime()
      || a.member.birthday.localeCompare(b.member.birthday)
    ))
}
