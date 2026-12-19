// 今のURLのクエリパラメータのうち、paramNamesのパラメータだけを、correctQueryStringの値に合わせる。
// correctQueryStringにないものはなくす。
// utm_sourceなど、paramNamesにないパラメータはアクセス解析などで使われるため、そのまま残す。
export function updateQueryString(queryString: string, paramNames: string[], correctQueryString: string): string {
  const searchParams = new URLSearchParams(queryString)
  const correctSearchParams = new URLSearchParams(correctQueryString)

  for (const name of paramNames) {
    const value = correctSearchParams.get(name)
    if (value === null) {
      searchParams.delete(name)
    } else {
      searchParams.set(name, value)
    }
  }

  const updatedQueryString = searchParams.toString()
  return updatedQueryString ? `?${updatedQueryString}` : ""
}
