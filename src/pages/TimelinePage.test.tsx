// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { afterEach, describe, expect, test } from "vitest"
import type { Group, TimelineRow } from "../types/data"
import { TimelinePage } from "./TimelinePage"

const groups: Group[] = [
  { id: "morningmusume", name: "モーニング娘。" },
  { id: "angerme", name: "アンジュルム" },
]

function createTimelineRow(timelineRow: Partial<TimelineRow> = {}): TimelineRow {
  return {
    member: { id: "member-a", name: "メンバーA", birthday: "2000-01-01" },
    startedAt: "2025-01-01",
    endedAt: null,
    isActive: true,
    ...timelineRow,
  }
}

// グループのリンクがルーターを必要とするため、MemoryRouterの中で表示する。
function renderTimelinePage({ rows = [createTimelineRow()], minDate = new Date(2025, 0, 1), today = new Date(2025, 11, 31) }: {
  rows?: TimelineRow[]
  minDate?: Date
  today?: Date
} = {}) {
  render(
    <MemoryRouter>
      <TimelinePage groups={groups} selectedGroup={groups[0]} rows={rows} minDate={minDate} today={today} />
    </MemoryRouter>,
  )
}

function getRows() {
  return within(screen.getByRole("list", { name: "メンバー" })).getAllByRole("listitem")
}

function getBarStyle(row: HTMLElement) {
  const bar = within(row).getByRole("img")
  return { left: parseFloat(bar.style.left), width: parseFloat(bar.style.width) }
}

afterEach(cleanup)

describe("TimelinePage", () => {
  test("グループ名を含む見出しを表示する", () => {
    renderTimelinePage()

    expect(screen.getByRole("heading", { level: 1, name: "モーニング娘。 在籍タイムライン" })).toBeDefined()
  })

  test("受け取った順に1人1行でメンバー名を表示する", () => {
    renderTimelinePage({
      rows: [
        createTimelineRow({ member: { id: "member-b", name: "メンバーB", birthday: "1990-01-01" } }),
        createTimelineRow({ member: { id: "member-a", name: "メンバーA", birthday: "2000-01-01" } }),
      ],
    })

    expect(getRows().map((row) => row.textContent)).toEqual(["メンバーB", "メンバーA"])
  })

  test("現役とOGを区別してバーを表示する", () => {
    renderTimelinePage({
      rows: [
        createTimelineRow({ member: { id: "member-a", name: "メンバーA", birthday: "2000-01-01" }, isActive: true }),
        createTimelineRow({
          member: { id: "member-b", name: "メンバーB", birthday: "2000-01-01" },
          endedAt: "2025-06-30",
          isActive: false,
        }),
      ],
    })

    const [rowA, rowB] = getRows()
    expect(within(rowA).getByRole("img", { name: "現役" })).toBeDefined()
    expect(within(rowB).getByRole("img", { name: "OG" })).toBeDefined()
  })

  test("最も古い加入日の年の初めから今日までを横幅として、在籍期間の位置にバーを表示する", () => {
    // 2025年1月1日から12月31日までの365日を横幅とする。加入日と卒業日の両方を含めて描く。
    renderTimelinePage({
      rows: [createTimelineRow({ startedAt: "2025-01-02", endedAt: "2025-01-03", isActive: false })],
      minDate: new Date(2025, 0, 2),
      today: new Date(2025, 11, 31),
    })

    const { left, width } = getBarStyle(getRows()[0])
    expect(left).toBeCloseTo((1 / 365) * 100)
    expect(width).toBeCloseTo((2 / 365) * 100)
  })

  test("卒業日のない在籍は今日まで描く", () => {
    renderTimelinePage({
      rows: [createTimelineRow({ startedAt: "2025-07-02", endedAt: null })],
      today: new Date(2025, 11, 31),
    })

    const { left, width } = getBarStyle(getRows()[0])
    expect(left + width).toBeCloseTo(100)
  })

  test("今日より後に卒業する在籍は今日まで描く", () => {
    renderTimelinePage({
      rows: [createTimelineRow({ startedAt: "2025-07-02", endedAt: "2026-01-10", isActive: true })],
      today: new Date(2025, 11, 31),
    })

    const { left, width } = getBarStyle(getRows()[0])
    expect(left + width).toBeCloseTo(100)
  })

  test("最も古い加入日の年から今日の年までの目盛りを表示する", () => {
    renderTimelinePage({ minDate: new Date(2023, 5, 1), today: new Date(2025, 11, 31) })

    const yearLabels = within(screen.getByRole("list", { name: "年" })).getAllByRole("listitem")
    expect(yearLabels.map((yearLabel) => yearLabel.textContent)).toEqual(["2023", "2024", "2025"])
  })

  test("グループのタイムラインへのリンクをグループの一覧の順に表示し、選択中のグループを示す", () => {
    renderTimelinePage()

    const links = within(screen.getByRole("navigation", { name: "タイムラインの対象" })).getAllByRole("link")
    expect(links.map((link) => link.textContent)).toEqual(["モーニング娘。", "アンジュルム"])
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/timelines/morningmusume", "/timelines/angerme"])
    expect(links.map((link) => link.getAttribute("aria-current"))).toEqual(["page", null])
  })
})
