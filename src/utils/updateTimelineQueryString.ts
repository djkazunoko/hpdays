import { toTimelineQueryString } from "./toTimelineQueryString"

const timelineSearchParamNames = ["member"]

// 今のURLのクエリパラメータのうち、タイムラインの条件（member）だけを表示内容に合わせた値にする。
// utm_sourceなど、それ以外のパラメータはアクセス解析などで使われるため、そのまま残す。
export function updateTimelineQueryString(queryString: string, selectedMemberId: string | null): string {
  const searchParams = new URLSearchParams(queryString)
  const timelineSearchParams = new URLSearchParams(toTimelineQueryString(selectedMemberId))

  for (const name of timelineSearchParamNames) {
    const value = timelineSearchParams.get(name)
    if (value === null) {
      searchParams.delete(name)
    } else {
      searchParams.set(name, value)
    }
  }

  const updatedQueryString = searchParams.toString()
  return updatedQueryString ? `?${updatedQueryString}` : ""
}
