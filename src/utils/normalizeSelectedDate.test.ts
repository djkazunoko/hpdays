import { describe, expect, test } from "vitest"
import { normalizeSelectedDate } from "./normalizeSelectedDate"

const minDate = new Date(2008, 5, 22)
const today = new Date(2026, 10, 18, 12, 0)

describe("normalizeSelectedDate", () => {
  test("範囲内の日付はそのまま返す", () => {
    expect(normalizeSelectedDate(new Date(2015, 0, 2), minDate, today)).toEqual(new Date(2015, 0, 2))
  })

  test("今日の日付は指定できる", () => {
    expect(normalizeSelectedDate(new Date(2026, 10, 18), minDate, today)).toEqual(new Date(2026, 10, 18))
  })

  test("最も古い日付は指定できる", () => {
    expect(normalizeSelectedDate(new Date(2008, 5, 22), minDate, today)).toEqual(new Date(2008, 5, 22))
  })

  test("最も古い日付より前の日付は、最も古い日付に寄せる", () => {
    expect(normalizeSelectedDate(new Date(2008, 5, 21), minDate, today)).toEqual(new Date(2008, 5, 22))
  })

  test("未来の在籍データは持たないため、未来の日付はnullを返し、指定なしとして扱う", () => {
    expect(normalizeSelectedDate(new Date(2026, 10, 19), minDate, today)).toBeNull()
  })

  test("日付を指定していない場合はnullを返す", () => {
    expect(normalizeSelectedDate(null, minDate, today)).toBeNull()
  })
})
