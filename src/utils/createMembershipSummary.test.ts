import { describe, expect, test } from "vitest"
import { createMembershipSummary } from "./createMembershipSummary"

describe("createMembershipSummary", () => {
  test("在籍期間に、基準日時点の在籍日数と現役かどうかを加える", () => {
    expect(createMembershipSummary({ startedAt: "2011-01-02", endedAt: "2023-11-29" }, new Date(2026, 8, 10))).toEqual({
      startedAt: "2011-01-02",
      endedAt: "2023-11-29",
      membershipDays: 4715,
      isMinimumMembershipDays: false,
      isActive: false,
    })
  })

  test("卒業日を迎える前の在籍は、基準日までの在籍日数とし、現役とする", () => {
    expect(createMembershipSummary({ startedAt: "2025-01-01", endedAt: "2025-12-31" }, new Date(2025, 0, 10))).toMatchObject({
      membershipDays: 10,
      isActive: true,
    })
  })

  test("月単位の加入日は、最小在籍日数とする", () => {
    expect(createMembershipSummary({ startedAt: "2020-01", endedAt: null }, new Date(2020, 1, 1))).toMatchObject({
      membershipDays: 2,
      isMinimumMembershipDays: true,
    })
  })
})
