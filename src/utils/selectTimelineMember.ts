import type { MembershipPeriod, RelationToSelectedMember, Timeline, TimelineRow } from "../types/data"
import { parseMembershipDate } from "./parseMembershipDate"

// 在籍日数と同じく、加入日と終了日の両方を含めて重なりを判定する。卒業日のない在籍は終わりがないものとする。
function isMembershipPeriodOverlapping(a: MembershipPeriod, b: MembershipPeriod): boolean {
  const startsBeforeEnd = (start: string, end: string | null) =>
    end === null || parseMembershipDate(start).getTime() <= parseMembershipDate(end).getTime()

  return startsBeforeEnd(a.startedAt, b.endedAt) && startsBeforeEnd(b.startedAt, a.endedAt)
}

// 選んだメンバーの行を選択中の行とし、各行に選んだメンバーとの関係を含める。
// 対象の行にいないメンバーは選ばず、メンバーを選んでいない場合と同じく関係をnullとする。
export function selectTimelineMember(
  rows: Omit<TimelineRow, "relationToSelectedMember">[],
  selectedMemberId: string | null,
): Timeline {
  const selectedRow = rows.find((row) => row.member.id === selectedMemberId)

  function getRelation(row: Omit<TimelineRow, "relationToSelectedMember">): RelationToSelectedMember | null {
    if (!selectedRow) return null
    if (row === selectedRow) return "self"
    return isMembershipPeriodOverlapping(row, selectedRow) ? "overlapping" : "notOverlapping"
  }

  const rowsWithRelation = rows.map((row) => ({ ...row, relationToSelectedMember: getRelation(row) }))

  return {
    rows: rowsWithRelation,
    selectedRow: rowsWithRelation.find((row) => row.relationToSelectedMember === "self") ?? null,
    overlappingMemberCount: selectedRow
      ? rowsWithRelation.filter((row) => row.relationToSelectedMember === "overlapping").length
      : null,
  }
}
