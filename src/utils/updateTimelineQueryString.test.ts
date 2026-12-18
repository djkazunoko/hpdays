import { describe, expect, test } from "vitest"
import { updateTimelineQueryString } from "./updateTimelineQueryString"

describe("updateTimelineQueryString", () => {
  test("タイムラインの条件が表示内容と一致している場合は、そのまま返す", () => {
    expect(updateTimelineQueryString("?member=yamazaki-mei", "yamazaki-mei")).toBe("?member=yamazaki-mei")
  })

  test("条件がない場合は空文字を返す", () => {
    expect(updateTimelineQueryString("", null)).toBe("")
  })

  test("表示内容にないmemberはなくす", () => {
    expect(updateTimelineQueryString("?member=unknown-member", null)).toBe("")
  })

  test("タイムラインの条件ではないパラメータは、アクセス解析などで使われるためそのまま残す", () => {
    expect(updateTimelineQueryString("?utm_source=x&member=unknown-member&utm_campaign=release", null)).toBe("?utm_source=x&utm_campaign=release")
  })
})
