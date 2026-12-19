import { describe, expect, test } from "vitest"
import { toTimelineQueryString } from "./toTimelineQueryString"

describe("toTimelineQueryString", () => {
  test("選択中のメンバーをmemberのクエリパラメータにする", () => {
    expect(toTimelineQueryString("yamazaki-mei", null)).toBe("?member=yamazaki-mei")
  })

  test("指定日をYYYY-MM-DD形式のdateのクエリパラメータにする", () => {
    expect(toTimelineQueryString(null, new Date(2010, 0, 1))).toBe("?date=2010-01-01")
  })

  test("メンバーも日付も選んでいない場合は空文字を返す", () => {
    expect(toTimelineQueryString(null, null)).toBe("")
  })
})
