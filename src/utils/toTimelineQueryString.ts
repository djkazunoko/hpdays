// 選択中のメンバーを、URLで共有できるようクエリパラメータにする。メンバーを選んでいない場合はクエリパラメータなしとする。
export function toTimelineQueryString(selectedMemberId: string | null): string {
  const searchParams = new URLSearchParams()
  if (selectedMemberId) searchParams.set("member", selectedMemberId)

  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ""
}
