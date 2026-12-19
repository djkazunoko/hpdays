import { toIsoDateString } from "./toIsoDateString"

// 選択中のメンバーまたは指定日を、URLで共有できるようクエリパラメータにする。どちらもない場合はクエリパラメータなしとする。
export function toTimelineQueryString(selectedMemberId: string | null, selectedDate: Date | null): string {
  const searchParams = new URLSearchParams()
  if (selectedMemberId) searchParams.set("member", selectedMemberId)
  if (selectedDate) searchParams.set("date", toIsoDateString(selectedDate))

  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ""
}
