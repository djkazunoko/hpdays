import { Link, useNavigate } from "react-router"
import type { Group, MembershipStatusFilter, RankingEntry } from "../types/data"
import { toIsoDateString } from "../utils/toIsoDateString"
import { toRankingQueryString } from "../utils/toRankingQueryString"
import { toTimelineQueryString } from "../utils/toTimelineQueryString"
import { DateFieldset } from "./DateFieldset"
import { formatDate } from "./formatDate"
import { formatMembershipDays } from "./formatMembershipDays"
import { SelectedDatePanel } from "./SelectedDatePanel"

type Props = {
  groups: Group[]
  // nullはHello! Project全体のランキングを表す。
  selectedGroup: Group | null
  ranking: RankingEntry[]
  membershipStatusFilter: MembershipStatusFilter
  // nullは日付を指定していない（今日時点）ことを表す。
  selectedDate: Date | null
  // 日付の選択肢に出す最も古い日付。
  minDate: Date
  today: Date
}

// targetは「2016年1月1日時点の現役メンバー」のように、日付と合わせて誰のランキングかを表す。
// 「現役」「OG」がその日時点での状態であることを、文として読めるようにする。
const membershipStatusFilterOptions: {
  membershipStatusFilter: MembershipStatusFilter
  label: string
  target: string
}[] = [
  { membershipStatusFilter: "all", label: "すべて", target: "現役・OG" },
  { membershipStatusFilter: "active", label: "現役", target: "現役メンバー" },
  { membershipStatusFilter: "graduated", label: "OG", target: "OG" },
]

export function RankingPage({ groups, selectedGroup, ranking, membershipStatusFilter, selectedDate, minDate, today }: Props) {
  const navigate = useNavigate()
  const selectedOption = membershipStatusFilterOptions.find(
    (option) => option.membershipStatusFilter === membershipStatusFilter,
  )
  const targetOptions: { group: Group | null; label: string; pathname: string }[] = [
    { group: null, label: "ハロプロ全体", pathname: "/rankings" },
    ...groups.map((group) => ({ group, label: group.name, pathname: `/rankings/${group.id}` })),
  ]
  const baseDate = selectedDate ?? today
  const rankingTarget = `${formatDate(toIsoDateString(baseDate))}時点の${selectedOption?.target}`

  // 選んだ時点で、その日付のURLへ移動する。選択中の日付はURLだけで持ち、画面側では状態を持たない。
  // 条件を何度変えても「戻る」1回で前の画面に戻れるよう、日付と絞り込みの変更では履歴を置き換える。
  function selectDate(date: Date) {
    navigate({ search: toRankingQueryString(membershipStatusFilter, date) }, { replace: true })
  }

  return (
    <main>
      <h1>{selectedGroup ? `${selectedGroup.name} 在籍日数ランキング` : "ハロプロ在籍日数ランキング"}</h1>
      <p>{rankingTarget}</p>
      {/* タイムラインには現役・OGの絞り込みがないため、日付だけを引き継ぐ。 */}
      <Link
        to={{
          pathname: selectedGroup ? `/timelines/${selectedGroup.id}` : "/timelines",
          search: toTimelineQueryString(null, selectedDate),
        }}
      >
        {selectedGroup ? `${selectedGroup.name} 在籍年表` : "ハロプロ在籍年表"}
      </Link>
      <DateFieldset date={baseDate} minDate={minDate} today={today} onSelect={selectDate}>
        <Link to={{ search: toRankingQueryString(membershipStatusFilter, null) }} replace>今日</Link>
      </DateFieldset>
      <nav aria-label="ランキングの対象">
        <ul>
          {targetOptions.map((option) => (
            <li key={option.pathname}>
              {/* 対象を切り替えても、絞り込みと日付は引き継ぐ。 */}
              <Link
                to={{ pathname: option.pathname, search: toRankingQueryString(membershipStatusFilter, selectedDate) }}
                aria-current={option.group?.id === selectedGroup?.id ? "page" : undefined}
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="メンバーの絞り込み">
        <ul>
          {membershipStatusFilterOptions.map((option) => (
            <li key={option.membershipStatusFilter}>
              <Link
                to={{ search: toRankingQueryString(option.membershipStatusFilter, selectedDate) }}
                replace
                aria-current={option === selectedOption ? "page" : undefined}
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {ranking.length === 0 ? (
        <p>{rankingTarget}はいません</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>順位</th>
              <th>メンバー</th>
              <th>在籍日数</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((entry) => (
              <tr key={entry.member.id}>
                <td>{entry.rank}</td>
                <td>
                  <Link to={`/members/${entry.member.id}`}>{entry.member.name}</Link>
                </td>
                <td>{formatMembershipDays(entry)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {/* 画面の下の欄だけを見ても分かるよう、対象と絞り込みも文に入れる。 */}
      {selectedDate && (
        <SelectedDatePanel
          message={`${formatDate(toIsoDateString(selectedDate))}時点の${selectedGroup?.name ?? "ハロプロ"}の${selectedOption?.target} 在籍日数ランキング`}
          clearLabel="今日のランキングに戻す"
          clearSearch={toRankingQueryString(membershipStatusFilter, null)}
        />
      )}
    </main>
  )
}
