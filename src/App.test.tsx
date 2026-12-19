// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react"
import { MemoryRouter, useLocation, useNavigate } from "react-router"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import App from "./App"
import groupMemberships from "./data/group-memberships.json"
import members from "./data/members.json"

// 順位や日数の正しさは計算処理と画面のテストで検証し、ここではデータの追加・修正の影響を受けないよう表示されるメンバーだけを確認する。
function getRowMemberNames() {
  return screen.getAllByRole("row").slice(1).map((row) => within(row).getAllByRole("cell")[1].textContent).sort()
}

function getMemberNames(memberIds: string[]) {
  return memberIds.map((memberId) => members.find((member) => member.id === memberId)?.name).sort()
}

// 現役の表示を除いた、タイムラインの行のメンバー名を並べ替えて返す。
function getTimelineMemberNames() {
  const rows = within(screen.getByRole("list", { name: "メンバー" })).getAllByRole("listitem")
  return rows.map((row) => (within(row).queryByText("現役") ? row.textContent!.replace(/現役$/, "") : row.textContent)).sort()
}

// リダイレクト後のURLを確認するため、現在のURLを表示する。
function CurrentUrl() {
  const location = useLocation()
  return <output>{location.pathname + location.search}</output>
}

// ブラウザの「戻る」の代わりに使う。
function BackButton() {
  const navigate = useNavigate()
  return <button type="button" onClick={() => navigate(-1)}>戻る</button>
}

// 指定日時点のメンバー。卒業日当日はまだ在籍しているため含める。
function getGroupMemberIdsOnDate(groupId: string, date: string) {
  return groupMemberships
    .filter((membership) => membership.groupId === groupId && membership.startedAt <= date && (membership.endedAt === null || membership.endedAt >= date))
    .map((membership) => membership.memberId)
}

function getEarliestGroupStartedAt(groupId: string) {
  return groupMemberships
    .filter((membership) => membership.groupId === groupId)
    .map((membership) => membership.startedAt)
    .sort()[0]
}

// jsdomにはscrollIntoViewがないため、呼ばれたことを記録する関数で代用する。
const scrollIntoView = vi.fn()

beforeEach(() => {
  scrollIntoView.mockClear()
  Element.prototype.scrollIntoView = scrollIntoView
})

afterEach(() => {
  cleanup()
  // テストで固定した日付を戻し、次のテストに影響させない。
  vi.useRealTimers()
})

describe("App", () => {
  test("/は/rankingsへリダイレクトし、Hello! Project在籍日数ランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe("/rankings")
    expect(screen.getByRole("heading", { name: "ハロプロ在籍日数ランキング" })).toBeDefined()
  })

  test("/のクエリパラメータは、リダイレクト先へ引き継がない", () => {
    render(
      <MemoryRouter initialEntries={["/?status=active"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe("/rankings")
    expect(screen.getByRole("link", { name: "すべて" }).getAttribute("aria-current")).toBe("page")
  })

  test("/rankingsでグループ在籍のある全メンバーのHello! Project在籍日数ランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings"]}>
        <App />
      </MemoryRouter>,
    )

    expect(getRowMemberNames()).toEqual(getMemberNames([...new Set(groupMemberships.map((membership) => membership.memberId))]))
  })

  test.each([
    { groupId: "morningmusume", groupName: "モーニング娘。" },
    { groupId: "rosychronicle", groupName: "ロージークロニクル" },
  ])("/rankings/$groupId でそのグループに在籍した全メンバーの在籍日数ランキングを表示する", ({ groupId, groupName }) => {
    render(
      <MemoryRouter initialEntries={[`/rankings/${groupId}`]}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole("heading", { name: `${groupName} 在籍日数ランキング` })).toBeDefined()
    expect(getRowMemberNames()).toEqual(getMemberNames(
      groupMemberships.filter((membership) => membership.groupId === groupId).map((membership) => membership.memberId),
    ))
  })

  test("/rankings?status=activeで現役メンバーだけのHello! Project在籍日数ランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings?status=active"]}>
        <App />
      </MemoryRouter>,
    )

    expect(getRowMemberNames()).toEqual(getMemberNames([...new Set(
      groupMemberships.filter((membership) => membership.endedAt === null).map((membership) => membership.memberId),
    )]))
  })

  test("/rankings/:groupId?status=graduatedでそのグループを卒業したメンバーだけのランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume?status=graduated"]}>
        <App />
      </MemoryRouter>,
    )

    expect(getRowMemberNames()).toEqual(getMemberNames(
      groupMemberships
        .filter((membership) => membership.groupId === "morningmusume" && membership.endedAt !== null)
        .map((membership) => membership.memberId),
    ))
  })

  test("絞り込みのリンクを選ぶと、同じグループのランキングを絞り込んで表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "現役" }))

    expect(screen.getByRole("heading", { name: "モーニング娘。 在籍日数ランキング" })).toBeDefined()
    expect(getRowMemberNames()).toEqual(getMemberNames(
      groupMemberships
        .filter((membership) => membership.groupId === "morningmusume" && membership.endedAt === null)
        .map((membership) => membership.memberId),
    ))
  })

  test("グループのリンクを選ぶと、絞り込みを保ったままそのグループのランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings?status=active"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "モーニング娘。" }))

    expect(screen.getByRole("heading", { name: "モーニング娘。 在籍日数ランキング" })).toBeDefined()
    expect(screen.getByRole("link", { name: "現役" }).getAttribute("aria-current")).toBe("page")
    expect(getRowMemberNames()).toEqual(getMemberNames(
      groupMemberships
        .filter((membership) => membership.groupId === "morningmusume" && membership.endedAt === null)
        .map((membership) => membership.memberId),
    ))
  })

  test("/rankings/:groupId?status=active&date=YYYY-MM-DDでその日時点に在籍していたメンバーだけのランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume?status=active&date=2015-01-02"]}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByText("2015年1月2日時点の現役メンバー")).toBeDefined()
    expect(getRowMemberNames()).toEqual(getMemberNames(getGroupMemberIdsOnDate("morningmusume", "2015-01-02")))
  })

  test.each([
    { path: "/rankings?date=2015-02-29", label: "存在しない日付" },
    { path: "/rankings?date=unknown", label: "形式が違う値" },
    { path: "/rankings?date=2026-11-19", label: "未来の日付" },
  ])("「$label」は、日付のクエリパラメータをなくして今日時点のランキングを表示する", ({ path }) => {
    // Dateだけを固定し、画面の更新に使われるタイマーは実際のものを使う。
    vi.useFakeTimers({ toFake: ["Date"] })
    vi.setSystemTime(new Date(2026, 10, 18, 12, 0))
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe("/rankings")
    expect(screen.getByText("2026年11月18日時点の現役・OG")).toBeDefined()
  })

  test("対象の最も古い加入日より前の日付は、最も古い加入日に寄せる", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/rosychronicle?status=active&date=2010-01-01"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe(`/rankings/rosychronicle?status=active&date=${getEarliestGroupStartedAt("rosychronicle")}`)
  })

  test("定義していない絞り込みの値は、statusのクエリパラメータをなくしてすべてを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings?status=unknown&date=2015-01-02"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe("/rankings?date=2015-01-02")
    expect(screen.getByRole("link", { name: "すべて" }).getAttribute("aria-current")).toBe("page")
  })

  test("URLを書き換える場合も、ランキングの条件ではないパラメータは残す", () => {
    render(
      <MemoryRouter initialEntries={["/rankings?utm_source=x&status=unknown"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe("/rankings?utm_source=x")
  })

  test("対象を切り替えて日付がその対象の最も古い加入日より前になる場合は、最も古い加入日に寄せる", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume?date=2015-01-02"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "ロージークロニクル" }))

    expect(screen.getByRole("heading", { name: "ロージークロニクル 在籍日数ランキング" })).toBeDefined()
    expect(screen.getByRole("status").textContent).toBe(`/rankings/rosychronicle?date=${getEarliestGroupStartedAt("rosychronicle")}`)
  })

  test("年・月・日を選ぶと、絞り込みを保ったままその日時点のランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume?status=active"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByRole("combobox", { name: "年" }), { target: { value: "2015" } })
    fireEvent.change(screen.getByRole("combobox", { name: "月" }), { target: { value: "1" } })
    fireEvent.change(screen.getByRole("combobox", { name: "日" }), { target: { value: "2" } })

    expect(screen.getByText("2015年1月2日時点の現役メンバー")).toBeDefined()
    expect(screen.getByRole("link", { name: "現役" }).getAttribute("aria-current")).toBe("page")
    expect(getRowMemberNames()).toEqual(getMemberNames(getGroupMemberIdsOnDate("morningmusume", "2015-01-02")))
  })

  test("ランキングの絞り込みや日付を何度変えても、「戻る」1回で前の画面に戻る", () => {
    render(
      <MemoryRouter initialEntries={["/members/suzuki-moa", "/rankings/morningmusume"]}>
        <App />
        <CurrentUrl />
        <BackButton />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "現役" }))
    fireEvent.change(screen.getByRole("combobox", { name: "年" }), { target: { value: "2015" } })
    fireEvent.change(screen.getByRole("combobox", { name: "月" }), { target: { value: "1" } })
    fireEvent.change(screen.getByRole("combobox", { name: "日" }), { target: { value: "2" } })
    expect(screen.getByRole("status").textContent).toBe("/rankings/morningmusume?status=active&date=2015-01-02")
    fireEvent.click(screen.getByRole("link", { name: "今日" }))
    expect(screen.getByRole("status").textContent).toBe("/rankings/morningmusume?status=active")

    fireEvent.click(screen.getByRole("button", { name: "戻る" }))
    expect(screen.getByRole("status").textContent).toBe("/members/suzuki-moa")
  })

  test("ランキングの対象を切り替えた後は、「戻る」で切り替える前の対象に戻る", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume?status=active"]}>
        <App />
        <CurrentUrl />
        <BackButton />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "ハロプロ全体" }))
    expect(screen.getByRole("status").textContent).toBe("/rankings?status=active")

    fireEvent.click(screen.getByRole("button", { name: "戻る" }))
    expect(screen.getByRole("status").textContent).toBe("/rankings/morningmusume?status=active")
  })

  test("/members/:memberId でそのメンバーの在籍記録を表示する", () => {
    render(
      <MemoryRouter initialEntries={["/members/oda-sakura"]}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole("heading", { level: 1, name: "小田さくら" })).toBeDefined()
    expect(screen.getByRole("link", { name: "モーニング娘。" }).getAttribute("href")).toBe("/rankings/morningmusume")
  })

  test("ランキングのメンバー名を選ぶと、そのメンバーの詳細を表示する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "小田さくら" }))

    expect(screen.getByRole("heading", { level: 1, name: "小田さくら" })).toBeDefined()
  })

  test("メンバー詳細のランキングへのリンクを選ぶと、ランキングを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/members/oda-sakura"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "ハロプロ在籍日数ランキング" }))

    expect(screen.getByRole("heading", { level: 1, name: "ハロプロ在籍日数ランキング" })).toBeDefined()
  })

  test("/timelines/:groupId でそのグループに在籍した全メンバーのタイムラインを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume"]}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole("heading", { name: "モーニング娘。 在籍年表" })).toBeDefined()
    expect(getTimelineMemberNames()).toEqual(getMemberNames(
      groupMemberships.filter((membership) => membership.groupId === "morningmusume").map((membership) => membership.memberId),
    ))
  })

  test("/timelines でHello! Projectに在籍した全メンバーのタイムラインを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines"]}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole("heading", { name: "ハロプロ在籍年表" })).toBeDefined()
    expect(getTimelineMemberNames()).toEqual(getMemberNames(
      [...new Set(groupMemberships.map((membership) => membership.memberId))],
    ))
  })

  test("タイムラインのハロプロ全体のリンクを選ぶと、Hello! Project全体のタイムラインを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "ハロプロ全体" }))

    expect(screen.getByRole("heading", { name: "ハロプロ在籍年表" })).toBeDefined()
  })

  test("タイムラインのグループのリンクを選ぶと、そのグループのタイムラインを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "アンジュルム" }))

    expect(screen.getByRole("heading", { name: "アンジュルム 在籍年表" })).toBeDefined()
  })

  test("memberを付けたタイムラインのURLでは、そのメンバーを選んだ状態で表示する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume?member=suzuki-moa"]}>
        <App />
      </MemoryRouter>,
    )

    const selectedMember = screen.getByRole("region", { name: "選択中のメンバー" })
    expect(within(selectedMember).getByRole("heading", { name: "鈴木もあ" })).toBeDefined()
  })

  test.each([
    ["存在しないメンバー", "/timelines/morningmusume?member=unknown-member", "/timelines/morningmusume"],
    ["対象のグループに在籍していないメンバー", "/timelines/morningmusume?member=sakamoto-aoi", "/timelines/morningmusume"],
    ["タイムラインの条件ではないパラメータがある場合", "/timelines?utm_source=x&member=unknown-member", "/timelines?utm_source=x"],
  ])("%sは、memberのクエリパラメータをなくす", (_, path, expectedUrl) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe(expectedUrl)
    expect(screen.queryByRole("region", { name: "選択中のメンバー" })).toBeNull()
  })

  test("タイムラインの行を押すとそのメンバーを選び、もう一度押すと選択を解除する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )
    const getRowLink = () => within(screen.getByRole("list", { name: "メンバー" })).getByRole("link", { name: /^鈴木もあ/ })

    fireEvent.click(getRowLink())
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume?member=suzuki-moa")
    expect(screen.getByRole("region", { name: "選択中のメンバー" })).toBeDefined()

    fireEvent.click(getRowLink())
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume")
    expect(screen.queryByRole("region", { name: "選択中のメンバー" })).toBeNull()
  })

  test("タイムラインの対象を切り替えると選択中のメンバーを引き継ぎ、切り替え先にいない場合はなくす", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume?member=suzuki-moa"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "ハロプロ全体" }))
    expect(screen.getByRole("status").textContent).toBe("/timelines?member=suzuki-moa")

    fireEvent.click(screen.getByRole("link", { name: "アンジュルム" }))
    expect(screen.getByRole("status").textContent).toBe("/timelines/angerme")
  })

  test("タイムラインでメンバーを選び直したり解除したりしても、「戻る」1回で前の画面に戻る", () => {
    render(
      <MemoryRouter initialEntries={["/members/suzuki-moa", "/timelines/morningmusume"]}>
        <App />
        <CurrentUrl />
        <BackButton />
      </MemoryRouter>,
    )
    const clickRow = (name: RegExp) => {
      fireEvent.click(within(screen.getByRole("list", { name: "メンバー" })).getByRole("link", { name }))
    }

    clickRow(/^鈴木もあ/)
    clickRow(/^小田さくら/)
    clickRow(/^小田さくら/)
    clickRow(/^鈴木もあ/)
    fireEvent.click(screen.getByRole("link", { name: "選択を解除" }))
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume")

    fireEvent.click(screen.getByRole("button", { name: "戻る" }))
    expect(screen.getByRole("status").textContent).toBe("/members/suzuki-moa")
  })

  test("タイムラインの行を押したときは、押した行が動かないようスクロールしない", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(within(screen.getByRole("list", { name: "メンバー" })).getByRole("link", { name: /^鈴木もあ/ }))

    expect(screen.getByRole("region", { name: "選択中のメンバー" })).toBeDefined()
    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  test("タイムラインの対象を切り替えたときは、見出しと切り替えのリンクが隠れないようスクロールしない", () => {
    render(
      <MemoryRouter initialEntries={["/members/suzuki-moa"]}>
        <App />
      </MemoryRouter>,
    )
    fireEvent.click(screen.getByRole("link", { name: "モーニング娘。 在籍年表" }))
    scrollIntoView.mockClear()

    fireEvent.click(screen.getByRole("link", { name: "ハロプロ全体" }))

    expect(screen.getByRole("region", { name: "選択中のメンバー" })).toBeDefined()
    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  test.each(["ハロプロ在籍年表", "モーニング娘。 在籍年表"])("メンバー詳細の「%s」のリンクを選ぶと、そのメンバーの位置で開く", (name) => {
    render(
      <MemoryRouter initialEntries={["/members/suzuki-moa"]}>
        <App />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name }))

    expect(scrollIntoView).toHaveBeenCalledOnce()
  })

  test("dateを付けたタイムラインのURLでは、その日に在籍していなかったメンバーを薄くして表示する", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume?date=2015-01-02"]}>
        <App />
      </MemoryRouter>,
    )

    const rowLinks = within(screen.getByRole("list", { name: "メンバー" })).getAllByRole("link")
    const highlightedLinks = rowLinks.filter((link) => !/dimmed/.test(link.className))
    expect(highlightedLinks.map((link) => link.textContent!.replace(/現役$/, "")).sort())
      .toEqual(getMemberNames(getGroupMemberIdsOnDate("morningmusume", "2015-01-02")))
  })

  test.each([
    ["存在しない日付", "/timelines?date=2015-02-29", "/timelines"],
    ["形式が違う値", "/timelines?date=unknown", "/timelines"],
    ["未来の日付", "/timelines?utm_source=x&date=2026-11-19", "/timelines?utm_source=x"],
    ["最も古い加入日より前の日付", "/timelines/rosychronicle?date=2010-01-01", `/timelines/rosychronicle?date=${getEarliestGroupStartedAt("rosychronicle")}`],
    ["メンバーと日付の両方", "/timelines/morningmusume?member=suzuki-moa&date=2015-01-02", "/timelines/morningmusume?member=suzuki-moa"],
    ["存在しないメンバーと日付の両方", "/timelines/morningmusume?member=unknown-member&date=2015-01-02", "/timelines/morningmusume?date=2015-01-02"],
  ])("タイムラインで%sを指定した場合は、表示内容に合わせてURLを書き換える", (_, path, expectedUrl) => {
    vi.useFakeTimers({ toFake: ["Date"] })
    vi.setSystemTime(new Date(2026, 10, 18, 12, 0))
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    expect(screen.getByRole("status").textContent).toBe(expectedUrl)
  })

  test("タイムラインの日付やメンバーを何度変えても、「戻る」1回で前の画面に戻る", () => {
    render(
      <MemoryRouter initialEntries={["/members/suzuki-moa", "/timelines/morningmusume"]}>
        <App />
        <CurrentUrl />
        <BackButton />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "日付を指定する" }))
    fireEvent.change(screen.getByRole("combobox", { name: "年" }), { target: { value: "2015" } })
    fireEvent.change(screen.getByRole("combobox", { name: "月" }), { target: { value: "1" } })
    fireEvent.change(screen.getByRole("combobox", { name: "日" }), { target: { value: "2" } })
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume?date=2015-01-02")
    fireEvent.click(within(screen.getByRole("list", { name: "メンバー" })).getByRole("link", { name: /^鈴木もあ/ }))
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume?member=suzuki-moa")
    fireEvent.click(screen.getByRole("link", { name: "日付を指定する" }))
    fireEvent.click(screen.getAllByRole("link", { name: "指定を解除" })[0])
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume")

    fireEvent.click(screen.getByRole("button", { name: "戻る" }))
    expect(screen.getByRole("status").textContent).toBe("/members/suzuki-moa")
  })

  test("ランキングとタイムラインの間を、対象と日付を引き継いで移動する", () => {
    render(
      <MemoryRouter initialEntries={["/rankings/morningmusume?status=active&date=2015-01-02"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "モーニング娘。 在籍年表" }))
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume?date=2015-01-02")

    fireEvent.click(screen.getByRole("link", { name: "モーニング娘。 在籍日数ランキング" }))
    expect(screen.getByRole("status").textContent).toBe("/rankings/morningmusume?date=2015-01-02")
  })

  test("タイムラインの対象を切り替えた後は、「戻る」で切り替える前の対象に戻る", () => {
    render(
      <MemoryRouter initialEntries={["/timelines/morningmusume?member=suzuki-moa"]}>
        <App />
        <CurrentUrl />
        <BackButton />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "ハロプロ全体" }))
    expect(screen.getByRole("status").textContent).toBe("/timelines?member=suzuki-moa")

    fireEvent.click(screen.getByRole("button", { name: "戻る" }))
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume?member=suzuki-moa")
  })

  test("メンバー詳細の在籍年表へのリンクを選ぶと、そのメンバーを選んだタイムラインを表示する", () => {
    render(
      <MemoryRouter initialEntries={["/members/suzuki-moa"]}>
        <App />
        <CurrentUrl />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole("link", { name: "モーニング娘。 在籍年表" }))

    expect(screen.getByRole("heading", { level: 1, name: "モーニング娘。 在籍年表" })).toBeDefined()
    expect(screen.getByRole("status").textContent).toBe("/timelines/morningmusume?member=suzuki-moa")
  })

  test.each(["/rankings/unknown-group", "/timelines/unknown-group", "/members", "/members/unknown-member", "/unknown-page"])(
    "%sは存在しないページを表示する",
    (path) => {
      render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      )

      expect(screen.getByRole("heading", { name: "ページが見つかりません" })).toBeDefined()
    },
  )
})
