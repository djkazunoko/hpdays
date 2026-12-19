// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react"
import { MemoryRouter, useLocation } from "react-router"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import type { Group, GroupMembershipSummary, TimelineRow } from "../types/data"
import { TimelinePage, type TimelineLocationState } from "./TimelinePage"

const groups: Group[] = [
  { id: "morningmusume", name: "モーニング娘。" },
  { id: "angerme", name: "アンジュルム" },
]

function createGroupMembershipSummary(groupMembershipSummary: Partial<GroupMembershipSummary> = {}): GroupMembershipSummary {
  return {
    group: groups[0],
    startedAt: "2025-01-01",
    endedAt: null,
    membershipDays: 365,
    isMinimumMembershipDays: false,
    isActive: true,
    ...groupMembershipSummary,
  }
}

// グループ在籍を指定しない場合は、グループ別と同じく在籍期間の全体とする。
function createTimelineRow({ member, relationToSelectedMember, isActiveOnSelectedDate, groupMembershipSummaries, ...membership }: Partial<TimelineRow> = {}): TimelineRow {
  const { group, ...membershipSummary } = createGroupMembershipSummary(membership)
  return {
    member: member ?? { id: "member-a", name: "メンバーA", birthday: "2000-01-01" },
    ...membershipSummary,
    groupMembershipSummaries: groupMembershipSummaries ?? [{ group, ...membershipSummary }],
    relationToSelectedMember: relationToSelectedMember ?? null,
    isActiveOnSelectedDate: isActiveOnSelectedDate ?? null,
  }
}

// 日付の指定で移動した先のURLを確認するため、現在のURLを表示する。
function CurrentUrl() {
  const location = useLocation()
  return <output>{location.pathname + location.search}</output>
}

// 人数だけを別の要素で目立たせるため、段落全体の文字で探す。
function hasText(text: string) {
  return (_: string, element: Element | null) => element?.tagName === "P" && element.textContent === text
}

function getDateSelect(name: "年" | "月" | "日") {
  return screen.getByRole("combobox", { name }) as HTMLSelectElement
}

// 指定日の縦線は装飾のため役割を持たず、クラス名で取得する。
function getSelectedDateLine() {
  return document.querySelector<HTMLElement>('[class*="selectedDateLine"]')
}

// グループのリンクがルーターを必要とするため、MemoryRouterの中で表示する。
// 計算結果と同じく、選んだメンバー本人の行を選択中の行とする。
function renderTimelinePage({
  selectedGroup = groups[0],
  rows = [createTimelineRow()],
  minDate = new Date(2025, 0, 1),
  today = new Date(2025, 11, 31),
  selectedDate = null,
  locationState = null,
}: {
  selectedGroup?: Group | null
  rows?: TimelineRow[]
  minDate?: Date
  today?: Date
  selectedDate?: Date | null
  locationState?: TimelineLocationState | null
} = {}) {
  const selectedRow = rows.find((row) => row.relationToSelectedMember === "self") ?? null
  const overlappingMemberCount = selectedRow && rows.filter((row) => row.relationToSelectedMember === "overlapping").length
  const activeMemberCountOnSelectedDate = selectedDate && rows.filter((row) => row.isActiveOnSelectedDate).length
  const timeline = { rows, selectedRow, overlappingMemberCount, selectedDate, activeMemberCountOnSelectedDate }
  render(
    <MemoryRouter initialEntries={[{ pathname: "/", state: locationState }]}>
      <TimelinePage groups={groups} selectedGroup={selectedGroup} timeline={timeline} minDate={minDate} today={today} />
      <CurrentUrl />
    </MemoryRouter>,
  )
}

function getRows() {
  return within(screen.getByRole("list", { name: "メンバー" })).getAllByRole("listitem")
}

function getStyle(element: HTMLElement) {
  return { left: parseFloat(element.style.left), width: parseFloat(element.style.width) }
}

function getBarStyle(row: HTMLElement) {
  return getStyle(within(row).getByRole("img"))
}

// グループ在籍期間は、バーの中にバーの幅に対する割合で描く。
function getGroupMembershipStyles(row: HTMLElement) {
  return [...within(row).getByRole("img").children].map((element) => getStyle(element as HTMLElement))
}

// 選択中のメンバーの欄に並ぶ在籍を、ラベルと値の組で取得する。
function getSelectedMemberMemberships() {
  const selectedMember = screen.getByRole("region", { name: "選択中のメンバー" })
  return within(selectedMember).getAllByRole("term").map((term) => [term.textContent, term.nextElementSibling?.textContent])
}

const memberB = { id: "member-b", name: "メンバーB", birthday: "2000-01-01" }

// jsdomにはscrollIntoViewがないため、どの要素で呼ばれたかを記録する関数で代用する。
const scrollIntoView = vi.fn<(this: Element) => void>()

beforeEach(() => {
  scrollIntoView.mockClear()
  Element.prototype.scrollIntoView = scrollIntoView
})

afterEach(cleanup)

describe("TimelinePage", () => {
  test("グループ名を含む見出しを表示する", () => {
    renderTimelinePage()

    expect(screen.getByRole("heading", { level: 1, name: "モーニング娘。 在籍年表" })).toBeDefined()
  })

  test("Hello! Project全体の場合は、ハロプロ全体と分かる見出しを表示する", () => {
    renderTimelinePage({ selectedGroup: null })

    expect(screen.getByRole("heading", { level: 1, name: "ハロプロ在籍年表" })).toBeDefined()
  })

  test("受け取った順に1人1行でメンバー名を表示する", () => {
    renderTimelinePage({
      rows: [
        // 名前だけを比べるため、現役の表示がないOGにする。
        createTimelineRow({ member: { id: "member-b", name: "メンバーB", birthday: "1990-01-01" }, endedAt: "2025-06-30", isActive: false }),
        createTimelineRow({ member: { id: "member-a", name: "メンバーA", birthday: "2000-01-01" }, endedAt: "2025-06-30", isActive: false }),
      ],
    })

    expect(getRows().map((row) => row.textContent)).toEqual(["メンバーB", "メンバーA"])
  })

  test("現役のメンバーは、名前の後に現役と表示する", () => {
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

    expect(getRows().map((row) => row.textContent)).toEqual(["メンバーA現役", "メンバーB"])
  })

  test("バーには在籍期間を表す名前を付け、現役の在籍は終了日の代わりに「現在」とする", () => {
    renderTimelinePage({
      rows: [
        createTimelineRow({ startedAt: "2025-01-02", endedAt: null, isActive: true }),
        createTimelineRow({
          member: { id: "member-b", name: "メンバーB", birthday: "2000-01-01" },
          startedAt: "2020-01",
          endedAt: "2025-06-30",
          isActive: false,
        }),
      ],
    })

    const [rowA, rowB] = getRows()
    expect(within(rowA).getByRole("img", { name: "2025年1月2日〜現在" })).toBeDefined()
    expect(within(rowB).getByRole("img", { name: "2020年1月〜2025年6月30日" })).toBeDefined()
  })

  test("卒業日を迎える前の現役の在籍は、卒業日の代わりに「現在」とする", () => {
    renderTimelinePage({
      rows: [createTimelineRow({ startedAt: "2025-01-02", endedAt: "2026-01-10", isActive: true })],
      today: new Date(2025, 11, 31),
    })

    expect(within(getRows()[0]).getByRole("img", { name: "2025年1月2日〜現在" })).toBeDefined()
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

  test("グループ在籍期間を、バーの中の在籍期間の位置に描く", () => {
    // バーは2025年1月1日から12月31日までの365日。卒業日の後のH!P在籍は、グループ在籍期間に含めない。
    renderTimelinePage({
      rows: [createTimelineRow({
        startedAt: "2025-01-01",
        endedAt: "2025-12-31",
        isActive: true,
        groupMembershipSummaries: [
          createGroupMembershipSummary({ startedAt: "2025-01-02", endedAt: "2025-01-03" }),
          createGroupMembershipSummary({ startedAt: "2025-07-02", endedAt: "2025-09-30" }),
        ],
      })],
      today: new Date(2025, 11, 31),
    })

    const [first, second] = getGroupMembershipStyles(getRows()[0])
    expect(first.left).toBeCloseTo((1 / 365) * 100)
    expect(first.width).toBeCloseTo((2 / 365) * 100)
    expect(second.left).toBeCloseTo((182 / 365) * 100)
    expect(second.width).toBeCloseTo((91 / 365) * 100)
  })

  test("卒業日のないグループ在籍と、今日より後に卒業するグループ在籍は今日まで描く", () => {
    renderTimelinePage({
      rows: [
        createTimelineRow({ startedAt: "2025-07-02", endedAt: null }),
        createTimelineRow({
          member: { id: "member-b", name: "メンバーB", birthday: "2000-01-01" },
          startedAt: "2025-07-02",
          endedAt: "2026-01-10",
        }),
      ],
      today: new Date(2025, 11, 31),
    })

    for (const row of getRows()) {
      const [groupMembership] = getGroupMembershipStyles(row)
      expect(groupMembership.left).toBeCloseTo(0)
      expect(groupMembership.width).toBeCloseTo(100)
    }
  })

  test("現役のメンバーの行だけ、OGと異なる色にする", () => {
    renderTimelinePage({
      rows: [
        createTimelineRow({ isActive: true }),
        createTimelineRow({ member: memberB, endedAt: "2025-06-30", isActive: false }),
      ],
    })

    const links = getRows().map((row) => within(row).getByRole("link"))
    expect(links.map((link) => /activeRow/.test(link.className))).toEqual([true, false])
  })

  test("Hello! Project全体の場合は、バーの太さの凡例を表示する", () => {
    renderTimelinePage({ selectedGroup: null })

    expect(within(screen.getByRole("list", { name: "凡例" })).getAllByRole("listitem").map((item) => item.textContent))
      .toEqual(["グループ在籍", "グループ外のハロプロ在籍（研修生・グループ卒業後など）"])
  })

  test("グループ別の場合は、バー全体がグループ在籍のため凡例を表示しない", () => {
    renderTimelinePage()

    expect(screen.queryByRole("list", { name: "凡例" })).toBeNull()
  })

  test("最も古い加入日の年から今日の年までの目盛りを表示する", () => {
    renderTimelinePage({ minDate: new Date(2023, 5, 1), today: new Date(2025, 11, 31) })

    const yearLabels = within(screen.getByRole("list", { name: "年" })).getAllByRole("listitem")
    expect(yearLabels.map((yearLabel) => yearLabel.textContent)).toEqual(["2023", "2024", "2025"])
  })

  test("6年分以上ある場合は、年の数字が重ならないよう偶数の年だけを表示する", () => {
    renderTimelinePage({ minDate: new Date(2020, 5, 1), today: new Date(2025, 11, 31) })

    const yearLabels = within(screen.getByRole("list", { name: "年" })).getAllByRole("listitem")
    expect(yearLabels.map((yearLabel) => yearLabel.textContent)).toEqual(["2020", "2022", "2024"])
  })

  test("ハロプロ全体、グループの一覧の順に、タイムラインへのリンクを表示し、選択中の対象を示す", () => {
    renderTimelinePage()

    const links = within(screen.getByRole("navigation", { name: "年表の対象" })).getAllByRole("link")
    expect(links.map((link) => link.textContent)).toEqual(["ハロプロ全体", "モーニング娘。", "アンジュルム"])
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/timelines", "/timelines/morningmusume", "/timelines/angerme"])
    expect(links.map((link) => link.getAttribute("aria-current"))).toEqual([null, "page", null])
  })

  test("Hello! Project全体の場合は、ハロプロ全体のリンクを選択中として示す", () => {
    renderTimelinePage({ selectedGroup: null })

    const links = within(screen.getByRole("navigation", { name: "年表の対象" })).getAllByRole("link")
    expect(links.map((link) => link.getAttribute("aria-current"))).toEqual(["page", null, null])
  })

  test("行は、そのメンバーを選ぶリンクにする", () => {
    renderTimelinePage({ rows: [createTimelineRow(), createTimelineRow({ member: memberB })] })

    const links = getRows().map((row) => within(row).getByRole("link"))
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/?member=member-a", "/?member=member-b"])
    expect(links.map((link) => link.getAttribute("aria-current"))).toEqual([null, null])
  })

  test("選択中のメンバーの行は選択中として示し、もう一度押すと選択を解除するリンクにする", () => {
    renderTimelinePage({
      rows: [
        createTimelineRow({ relationToSelectedMember: "self" }),
        createTimelineRow({ member: memberB, relationToSelectedMember: "overlapping" }),
      ],
    })

    const links = getRows().map((row) => within(row).getByRole("link"))
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/", "/?member=member-b"])
    expect(links.map((link) => link.getAttribute("aria-current"))).toEqual(["true", null])
  })

  test("選んだメンバーと在籍期間が重ならないメンバーの行だけを薄くする", () => {
    const memberC = { id: "member-c", name: "メンバーC", birthday: "2000-01-01" }
    renderTimelinePage({
      rows: [
        createTimelineRow({ relationToSelectedMember: "self" }),
        createTimelineRow({ member: memberB, relationToSelectedMember: "overlapping" }),
        createTimelineRow({ member: memberC, relationToSelectedMember: "notOverlapping" }),
      ],
    })

    const links = getRows().map((row) => within(row).getByRole("link"))
    expect(links.map((link) => /dimmed/.test(link.className))).toEqual([false, false, true])
  })

  test("メンバーを選んでいない場合は、どの行も薄くしない", () => {
    renderTimelinePage({ rows: [createTimelineRow(), createTimelineRow({ member: memberB })] })

    const links = getRows().map((row) => within(row).getByRole("link"))
    expect(links.map((link) => /dimmed/.test(link.className))).toEqual([false, false])
  })

  test("グループ別の場合は、選択中のメンバーの名前と、そのグループの在籍期間・在籍日数を表示する", () => {
    renderTimelinePage({
      rows: [createTimelineRow({
        startedAt: "2020-01",
        endedAt: "2025-06-30",
        isActive: false,
        membershipDays: 1978,
        isMinimumMembershipDays: true,
        relationToSelectedMember: "self",
      })],
    })

    const selectedMember = screen.getByRole("region", { name: "選択中のメンバー" })
    expect(within(selectedMember).getByRole("heading", { name: "メンバーA" })).toBeDefined()
    expect(getSelectedMemberMemberships()).toEqual([["モーニング娘。", "2020年1月 〜 2025年6月30日（1978日以上）"]])
  })

  test("Hello! Project全体の場合は、ハロプロの在籍に続けて、グループごとの在籍を表示する", () => {
    renderTimelinePage({
      selectedGroup: null,
      rows: [createTimelineRow({
        startedAt: "2025-01-01",
        membershipDays: 365,
        relationToSelectedMember: "self",
        groupMembershipSummaries: [
          createGroupMembershipSummary({ startedAt: "2025-02-01", endedAt: "2025-06-30", membershipDays: 150, isActive: false }),
          createGroupMembershipSummary({ group: groups[1], startedAt: "2025-07-01", membershipDays: 184 }),
        ],
      })],
    })

    expect(getSelectedMemberMemberships()).toEqual([
      ["ハロプロ", "2025年1月1日 〜 現在（365日）"],
      ["モーニング娘。", "2025年2月1日 〜 2025年6月30日（150日）"],
      ["アンジュルム", "2025年7月1日 〜 現在（184日）"],
    ])
  })

  test("卒業日を迎える前の選択中のメンバーは、卒業日の代わりに「現在」と表示する", () => {
    renderTimelinePage({
      rows: [createTimelineRow({ startedAt: "2025-01-02", endedAt: "2026-01-10", isActive: true, relationToSelectedMember: "self" })],
    })

    expect(getSelectedMemberMemberships()).toEqual([["モーニング娘。", "2025年1月2日 〜 現在（365日）"]])
  })

  test.each([
    { selectedGroup: groups[0], expected: "モーニング娘。の在籍期間が重なるメンバー：1人" },
    { selectedGroup: null, expected: "ハロプロの在籍期間が重なるメンバー：1人" },
  ])("選択中のメンバーの欄に「$expected」と表示する", ({ selectedGroup, expected }) => {
    renderTimelinePage({
      selectedGroup,
      rows: [
        createTimelineRow({ relationToSelectedMember: "self" }),
        createTimelineRow({ member: memberB, relationToSelectedMember: "overlapping" }),
      ],
    })

    expect(within(screen.getByRole("region", { name: "選択中のメンバー" })).getByText(expected)).toBeDefined()
  })

  test.each([
    { selectedGroup: groups[0], expected: "モーニング娘。の歴代メンバー：2人", guide: "名前やバーを押すと、モーニング娘。の在籍期間が重なるメンバーが分かります。" },
    { selectedGroup: null, expected: "ハロプロの掲載メンバー：2人", guide: "名前やバーを押すと、ハロプロの在籍期間が重なるメンバーが分かります。" },
  ])("「$expected」と、メンバーを選ぶ操作の案内を表示する", ({ selectedGroup, expected, guide }) => {
    renderTimelinePage({ selectedGroup, rows: [createTimelineRow(), createTimelineRow({ member: memberB })] })

    expect(screen.getByText(hasText(expected))).toBeDefined()
    expect(screen.getByText(guide)).toBeDefined()
  })

  test("選択中のメンバーの欄に、メンバー詳細へのリンクと選択を解除するリンクを表示する", () => {
    renderTimelinePage({ rows: [createTimelineRow({ relationToSelectedMember: "self" })] })

    const selectedMember = screen.getByRole("region", { name: "選択中のメンバー" })
    expect(within(selectedMember).getByRole("link", { name: "メンバー詳細" }).getAttribute("href")).toBe("/members/member-a")
    expect(within(selectedMember).getByRole("link", { name: "選択を解除" }).getAttribute("href")).toBe("/")
  })

  test("メンバーを選んでいない場合は、選択中のメンバーの欄を表示しない", () => {
    renderTimelinePage()

    expect(screen.queryByRole("region", { name: "選択中のメンバー" })).toBeNull()
  })

  test("選択中のメンバーの位置で開くよう指定された場合は、そのバーが見える位置で開く", () => {
    renderTimelinePage({
      locationState: { opensAtSelectedMember: true },
      rows: [
        createTimelineRow({ relationToSelectedMember: "overlapping" }),
        createTimelineRow({ member: memberB, relationToSelectedMember: "self" }),
      ],
    })

    expect(scrollIntoView.mock.contexts).toEqual([within(getRows()[1]).getByRole("img")])
  })

  test("指定がない場合は、メンバーを選んでいてもページの先頭から表示する", () => {
    renderTimelinePage({ rows: [createTimelineRow({ relationToSelectedMember: "self" })] })

    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  test("対象を切り替えるリンクは、選択中のメンバーを引き継ぐ", () => {
    renderTimelinePage({ rows: [createTimelineRow({ relationToSelectedMember: "self" })] })

    const links = within(screen.getByRole("navigation", { name: "年表の対象" })).getAllByRole("link")
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/timelines?member=member-a",
      "/timelines/morningmusume?member=member-a",
      "/timelines/angerme?member=member-a",
    ])
  })

  describe("日付の指定", () => {
    test("日付を指定していない場合は、プルダウンの代わりに今日を指定するリンクを表示し、縦線と指定日の欄を表示しない", () => {
      renderTimelinePage()

      expect(screen.queryByRole("combobox")).toBeNull()
      expect(screen.getByRole("link", { name: "日付を指定する" }).getAttribute("href")).toBe("/?date=2025-12-31")
      expect(getSelectedDateLine()).toBeNull()
      expect(screen.queryByRole("region", { name: "指定中の日付" })).toBeNull()
    })

    test("日付を指定している場合は、その日をプルダウンで選択し、選び直すとその日付へ移動する", () => {
      renderTimelinePage({ selectedDate: new Date(2025, 0, 2) })
      expect([getDateSelect("年").value, getDateSelect("月").value, getDateSelect("日").value]).toEqual(["2025", "1", "2"])
      expect(screen.queryByRole("link", { name: "日付を指定する" })).toBeNull()

      fireEvent.change(getDateSelect("月"), { target: { value: "3" } })

      expect(screen.getByRole("status").textContent).toBe("/?date=2025-03-02")
    })

    test.each([
      { selectedGroup: groups[0], label: "2025年1月2日にモーニング娘。に在籍していたメンバー", allMembersLabel: "モーニング娘。の歴代メンバー" },
      { selectedGroup: null, label: "2025年1月2日にハロプロに在籍していた掲載メンバー", allMembersLabel: "ハロプロの掲載メンバー" },
    ])("年表の上と画面の下に「$label」の人数を表示する", ({ selectedGroup, label, allMembersLabel }) => {
      renderTimelinePage({
        selectedGroup,
        selectedDate: new Date(2025, 0, 2),
        rows: [
          createTimelineRow({ isActiveOnSelectedDate: true }),
          createTimelineRow({ member: memberB, isActiveOnSelectedDate: false }),
        ],
      })

      const expected = hasText(`${label}：1人`)
      expect(screen.getAllByText(expected)).toHaveLength(2)
      expect(within(screen.getByRole("region", { name: "指定中の日付" })).getByText(expected)).toBeDefined()
      // 全体の人数は、指定日の人数に替える。
      expect(screen.queryByText(hasText(`${allMembersLabel}：2人`))).toBeNull()
    })

    test.each([
      { selectedGroup: groups[0], name: "この日にモーニング娘。に在籍していたメンバー" },
      { selectedGroup: null, name: "この日にハロプロに在籍していたメンバー" },
    ])("日付の欄の見出しを「$name」とする", ({ selectedGroup, name }) => {
      renderTimelinePage({ selectedGroup })

      expect(screen.getByRole("group", { name })).toBeDefined()
    })

    test("日付の欄と画面の下の欄の両方に、指定を解除するリンクを表示する", () => {
      renderTimelinePage({ selectedDate: new Date(2025, 0, 2) })

      for (const area of [screen.getByRole("group"), screen.getByRole("region", { name: "指定中の日付" })]) {
        expect(within(area).getByRole("link", { name: "指定を解除" }).getAttribute("href")).toBe("/")
      }
    })

    test("メンバーを選んでいるときに日付を指定すると、メンバーの選択は外れる", () => {
      renderTimelinePage({ rows: [createTimelineRow({ relationToSelectedMember: "self" })] })

      fireEvent.click(screen.getByRole("link", { name: "日付を指定する" }))

      expect(screen.getByRole("status").textContent).toBe("/?date=2025-12-31")
    })

    test("日付を指定しているときの行のリンクは、指定日を外してメンバーを選ぶ", () => {
      renderTimelinePage({ selectedDate: new Date(2025, 0, 2) })

      expect(within(getRows()[0]).getByRole("link").getAttribute("href")).toBe("/?member=member-a")
    })

    test("指定日に在籍していなかったメンバーの行だけを薄くする", () => {
      renderTimelinePage({
        selectedDate: new Date(2025, 0, 2),
        rows: [
          createTimelineRow({ isActiveOnSelectedDate: true }),
          createTimelineRow({ member: memberB, isActiveOnSelectedDate: false }),
        ],
      })

      const links = getRows().map((row) => within(row).getByRole("link"))
      expect(links.map((link) => /dimmed/.test(link.className))).toEqual([false, true])
    })

    test("指定日の位置に縦線を引く", () => {
      // 2025年1月1日から12月31日までの365日を横幅とし、指定日の1日の中央に引く。
      renderTimelinePage({ selectedDate: new Date(2025, 0, 2) })

      expect(parseFloat(getSelectedDateLine()!.style.left)).toBeCloseTo((1.5 / 365) * 100)
    })

    test("対象を切り替えるリンクは、指定日を引き継ぐ", () => {
      renderTimelinePage({ selectedDate: new Date(2025, 0, 2) })

      const links = within(screen.getByRole("navigation", { name: "年表の対象" })).getAllByRole("link")
      expect(links.map((link) => link.getAttribute("href"))).toEqual([
        "/timelines?date=2025-01-02",
        "/timelines/morningmusume?date=2025-01-02",
        "/timelines/angerme?date=2025-01-02",
      ])
    })
  })

  test.each([
    { selectedGroup: null, name: "ハロプロ在籍日数ランキング", pathname: "/rankings" },
    { selectedGroup: groups[0], name: "モーニング娘。 在籍日数ランキング", pathname: "/rankings/morningmusume" },
  ])("「$name」へのリンクは指定日を引き継ぎ、選択中のメンバーは引き継がない", ({ selectedGroup, name, pathname }) => {
    renderTimelinePage({ selectedGroup, selectedDate: new Date(2025, 0, 2) })
    expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(`${pathname}?date=2025-01-02`)

    cleanup()
    renderTimelinePage({ selectedGroup, rows: [createTimelineRow({ relationToSelectedMember: "self" })] })
    expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(pathname)
  })
})
