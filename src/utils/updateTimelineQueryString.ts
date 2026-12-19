import { toTimelineQueryString } from "./toTimelineQueryString"
import { updateQueryString } from "./updateQueryString"

// 今のURLのクエリパラメータのうち、タイムラインの条件（member）だけを表示内容に合わせた値にする。
export function updateTimelineQueryString(queryString: string, selectedMemberId: string | null): string {
  return updateQueryString(queryString, ["member"], toTimelineQueryString(selectedMemberId))
}
