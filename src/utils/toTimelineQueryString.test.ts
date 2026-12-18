import { describe, expect, test } from "vitest"
import { toTimelineQueryString } from "./toTimelineQueryString"

describe("toTimelineQueryString", () => {
  test("選択中のメンバーをmemberのクエリパラメータにする", () => {
    expect(toTimelineQueryString("yamazaki-mei")).toBe("?member=yamazaki-mei")
  })

  test("メンバーを選んでいない場合は空文字を返す", () => {
    expect(toTimelineQueryString(null)).toBe("")
  })
})
