import type { MembershipPeriod, MembershipSummary } from "../types/data"
import { calculateMembershipDays } from "./calculateMembershipDays"
import { isMinimumMembershipDays } from "./isMinimumMembershipDays"
import { matchesMembershipStatusFilter } from "./matchesMembershipStatusFilter"

// 在籍期間に、currentDate時点の在籍日数と現役かどうかを加える。
export function createMembershipSummary({ startedAt, endedAt }: MembershipPeriod, currentDate: Date): MembershipSummary {
  return {
    startedAt,
    endedAt,
    membershipDays: calculateMembershipDays({ startedAt, endedAt }, currentDate),
    isMinimumMembershipDays: isMinimumMembershipDays({ startedAt, endedAt }),
    isActive: matchesMembershipStatusFilter({ startedAt, endedAt }, "active", currentDate),
  }
}
