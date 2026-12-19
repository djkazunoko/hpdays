import { describe, expect, test } from "vitest"
import { updateTimelineQueryString } from "./updateTimelineQueryString"

describe("updateTimelineQueryString", () => {
  test("タイムラインの条件が表示内容と一致している場合は、そのまま返す", () => {
    expect(updateTimelineQueryString("?member=yamazaki-mei", "yamazaki-mei", null)).toBe("?member=yamazaki-mei")
  })

  test("条件がない場合は空文字を返す", () => {
    expect(updateTimelineQueryString("", null, null)).toBe("")
  })

  test("表示内容にないmemberはなくす", () => {
    expect(updateTimelineQueryString("?member=unknown-member", null, null)).toBe("")
  })

  test("メンバーを選んでいる場合は、dateをなくす", () => {
    expect(updateTimelineQueryString("?date=2010-01-01&member=yamazaki-mei", "yamazaki-mei", null)).toBe("?member=yamazaki-mei")
  })

  test("表示内容と異なるdateは、表示内容の値にする", () => {
    expect(updateTimelineQueryString("?date=1990-01-01", null, new Date(1997, 8, 14))).toBe("?date=1997-09-14")
  })

  test("タイムラインの条件ではないパラメータは、アクセス解析などで使われるためそのまま残す", () => {
    expect(updateTimelineQueryString("?utm_source=x&member=unknown-member&utm_campaign=release", null, null)).toBe("?utm_source=x&utm_campaign=release")
  })
})
