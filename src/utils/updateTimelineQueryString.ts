import { toTimelineQueryString } from "./toTimelineQueryString"
import { updateQueryString } from "./updateQueryString"

// 今のURLのクエリパラメータのうち、タイムラインの条件（member・date）だけを表示内容に合わせた値にする。
export function updateTimelineQueryString(
  queryString: string,
  selectedMemberId: string | null,
  selectedDate: Date | null,
): string {
  return updateQueryString(queryString, ["member", "date"], toTimelineQueryString(selectedMemberId, selectedDate))
}
