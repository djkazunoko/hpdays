import { formatDate } from "./formatDate"

// 卒業日が決まっていても、卒業日を迎えるまでは現役のため「現在」とする。メンバー詳細とタイムラインで同じ表示にする。
export function formatMembershipPeriod({ startedAt, endedAt, isActive }: {
  startedAt: string
  endedAt: string | null
  isActive: boolean
}): string {
  return `${formatDate(startedAt)} 〜 ${isActive || !endedAt ? "現在" : formatDate(endedAt)}`
}
