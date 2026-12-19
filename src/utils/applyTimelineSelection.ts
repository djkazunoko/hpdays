import type { MembershipPeriod, RelationToSelectedMember, Timeline, TimelineRow } from "../types/data"
import { parseMembershipDate } from "./parseMembershipDate"
import { toIsoDateString } from "./toIsoDateString"

type UnselectedTimelineRow = Omit<TimelineRow, "relationToSelectedMember" | "isActiveOnSelectedDate">

// 在籍日数と同じく、加入日と終了日の両方を含めて重なりを判定する。卒業日のない在籍は終わりがないものとする。
function isMembershipPeriodOverlapping(a: MembershipPeriod, b: MembershipPeriod): boolean {
  const startsBeforeEnd = (start: string, end: string | null) =>
    end === null || parseMembershipDate(start).getTime() <= parseMembershipDate(end).getTime()

  return startsBeforeEnd(a.startedAt, b.endedAt) && startsBeforeEnd(b.startedAt, a.endedAt)
}

// 選んだメンバーの行を選択中の行とし、各行に選んだメンバーとの関係と、指定日に在籍していたかを含める。
// 対象の行にいないメンバーは選ばず、メンバーを選んでいない場合と同じく関係をnullとする。
// メンバーの選択と指定日はどちらか一方だけとし、メンバーを選んだ場合は指定日をなくす。
export function applyTimelineSelection(
  rows: UnselectedTimelineRow[],
  requestedMemberId: string | null,
  requestedDate: Date | null,
): Timeline {
  const selectedRow = rows.find((row) => row.member.id === requestedMemberId)
  const selectedDate = selectedRow ? null : requestedDate

  function getRelation(row: UnselectedTimelineRow): RelationToSelectedMember | null {
    if (!selectedRow) return null
    if (row === selectedRow) return "self"
    return isMembershipPeriodOverlapping(row, selectedRow) ? "overlapping" : "notOverlapping"
  }

  // 指定日だけの期間と重なるかで判定し、メンバー同士の重なりと同じ数え方にする。
  function isActiveOnSelectedDate(row: UnselectedTimelineRow): boolean | null {
    if (!selectedDate) return null
    const date = toIsoDateString(selectedDate)
    return isMembershipPeriodOverlapping(row, { startedAt: date, endedAt: date })
  }

  const rowsWithSelection = rows.map((row) => ({
    ...row,
    relationToSelectedMember: getRelation(row),
    isActiveOnSelectedDate: isActiveOnSelectedDate(row),
  }))

  return {
    rows: rowsWithSelection,
    selectedRow: rowsWithSelection.find((row) => row.relationToSelectedMember === "self") ?? null,
    overlappingMemberCount: selectedRow
      ? rowsWithSelection.filter((row) => row.relationToSelectedMember === "overlapping").length
      : null,
    selectedDate,
    activeMemberCountOnSelectedDate: selectedDate
      ? rowsWithSelection.filter((row) => row.isActiveOnSelectedDate).length
      : null,
  }
}
