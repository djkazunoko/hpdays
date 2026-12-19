import { describe, expect, test } from "vitest"
import { updateQueryString } from "./updateQueryString"

describe("updateQueryString", () => {
  test("指定した名前のパラメータを、同じ位置のまま正しい値にする", () => {
    expect(updateQueryString("?a=1&b=2", ["a", "b"], "?b=3&a=1")).toBe("?a=1&b=3")
  })

  test("正しい値にないパラメータはなくす", () => {
    expect(updateQueryString("?a=1&b=2", ["a", "b"], "?b=2")).toBe("?b=2")
  })

  test("指定していない名前のパラメータはそのまま残す", () => {
    expect(updateQueryString("?utm_source=x&a=1", ["a"], "")).toBe("?utm_source=x")
  })

  test("パラメータがなくなる場合は空文字を返す", () => {
    expect(updateQueryString("?a=1", ["a"], "")).toBe("")
  })
})
