import type { MembershipStatusFilter } from "../types/data"
import { toRankingQueryString } from "./toRankingQueryString"
import { updateQueryString } from "./updateQueryString"

// 今のURLのクエリパラメータのうち、ランキングの条件（status・date）だけを表示内容に合わせた値にする。
export function updateRankingQueryString(
  queryString: string,
  membershipStatusFilter: MembershipStatusFilter,
  selectedDate: Date | null,
): string {
  return updateQueryString(queryString, ["status", "date"], toRankingQueryString(membershipStatusFilter, selectedDate))
}
