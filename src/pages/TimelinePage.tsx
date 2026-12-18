import type { CSSProperties } from "react"
import { Link } from "react-router"
import type { Group, MembershipPeriod, TimelineRow } from "../types/data"
import { parseMembershipDate } from "../utils/parseMembershipDate"
import { formatDate } from "./formatDate"
import styles from "./TimelinePage.module.css"

type Props = {
  groups: Group[]
  // nullの場合はHello! Project全体を表す。
  selectedGroup: Group | null
  rows: TimelineRow[]
  // 時間軸は、この日の年の初めから描く。
  minDate: Date
  today: Date
}

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000

// サマータイムなどで1日の長さが変わっても位置がずれないよう、UTCの同じ年月日で日数を数える。
function toDayNumber(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MILLISECONDS_PER_DAY
}

export function TimelinePage({ groups, selectedGroup, rows, minDate, today }: Props) {
  const startYear = minDate.getFullYear()
  const endYear = today.getFullYear()
  const years = Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index)
  const startDayNumber = toDayNumber(new Date(startYear, 0, 1))
  // 今日を含めて描くため、今日の終わり（翌日の始まり）を右端とする。
  const endDayNumber = toDayNumber(today) + 1

  // 日の始まりの位置を、時間軸の幅に対する割合で表す。
  function toPercent(dayNumber: number): number {
    return ((dayNumber - startDayNumber) / (endDayNumber - startDayNumber)) * 100
  }

  // 在籍期間を描く範囲を、日の番号で表す。
  // 卒業日も在籍に含めるため、卒業日の終わりまで描く。今日より後に卒業する在籍は今日までとする。
  function getDayRange(membershipPeriod: MembershipPeriod): { start: number; end: number } {
    const start = toDayNumber(parseMembershipDate(membershipPeriod.startedAt))
    const end = membershipPeriod.endedAt
      ? Math.min(toDayNumber(parseMembershipDate(membershipPeriod.endedAt)) + 1, endDayNumber)
      : endDayNumber
    return { start, end }
  }

  function getBarStyle(row: TimelineRow): CSSProperties {
    const { start, end } = getDayRange(row)
    const left = toPercent(start)
    return { left: `${left}%`, width: `${toPercent(end) - left}%` }
  }

  // グループ在籍期間はバーの中に描くため、バーの幅に対する割合で表す。
  function getGroupMembershipStyle(row: TimelineRow, groupMembershipPeriod: MembershipPeriod): CSSProperties {
    const bar = getDayRange(row)
    const { start, end } = getDayRange(groupMembershipPeriod)
    const barLength = bar.end - bar.start
    return {
      left: `${((start - bar.start) / barLength) * 100}%`,
      width: `${((end - start) / barLength) * 100}%`,
    }
  }

  const targetOptions: { group: Group | null; label: string; pathname: string }[] = [
    { group: null, label: "ハロプロ全体", pathname: "/timelines" },
    ...groups.map((group) => ({ group, label: group.name, pathname: `/timelines/${group.id}` })),
  ]

  return (
    <main className={styles.page}>
      <h1>{selectedGroup ? `${selectedGroup.name} 在籍年表` : "ハロプロ在籍年表"}</h1>
      <nav aria-label="年表の対象">
        <ul>
          {targetOptions.map((targetOption) => (
            <li key={targetOption.pathname}>
              <Link
                to={targetOption.pathname}
                aria-current={targetOption.group?.id === selectedGroup?.id ? "page" : undefined}
              >
                {targetOption.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* グループ別ではバー全体がグループ在籍期間のため、薄い部分がなく凡例を表示しない。 */}
      {!selectedGroup && (
        <ul className={styles.legend} aria-label="凡例">
          <li className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.groupMembershipSwatch}`} />グループ在籍
          </li>
          <li className={styles.legendItem}>
            <span className={styles.legendSwatch} />グループ外のハロプロ在籍（研修生・グループ卒業後など）
          </li>
        </ul>
      )}
      <div className={styles.scroller}>
        {/* 1年あたりの最小幅を確保するため、年数をCSSに渡す。 */}
        <div className={styles.timeline} style={{ "--year-count": years.length } as CSSProperties}>
          <div className={styles.axis}>
            <div className={styles.nameColumn} />
            <ol className={styles.years} aria-label="年">
              {years.map((year) => (
                <li key={year} className={styles.year} style={{ left: `${toPercent(toDayNumber(new Date(year, 0, 1)))}%` }}>
                  {year}
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.body}>
            {/* 補助線は行ごとに作らず、全行に重ねて1組だけ描く。 */}
            <div className={styles.gridLines} aria-hidden="true">
              {years.map((year) => (
                <span key={year} className={styles.gridLine} style={{ left: `${toPercent(toDayNumber(new Date(year, 0, 1)))}%` }} />
              ))}
            </div>
            <ol className={styles.rows} aria-label="メンバー">
              {rows.map((row) => (
                <li key={row.member.id} className={styles.row}>
                  <span className={`${styles.nameColumn} ${styles.name}`}>
                    {row.member.name}
                    {/* 歴代メンバーの多いグループでは現役が少なく、注目されるため、OGではなく現役に印を付ける。 */}
                    {row.isActive && <span className={styles.activeLabel}>現役</span>}
                  </span>
                  <span className={styles.track}>
                    {/* 卒業日が決まっていても、卒業日を迎えるまでは現役のため「現在」とする。 */}
                    <span
                      role="img"
                      aria-label={`${formatDate(row.startedAt)}〜${row.isActive || !row.endedAt ? "現在" : formatDate(row.endedAt)}`}
                      className={styles.bar}
                      style={getBarStyle(row)}
                    >
                      {row.groupMembershipPeriods.map((groupMembershipPeriod, index) => (
                        <span
                          key={index}
                          className={styles.groupMembership}
                          style={getGroupMembershipStyle(row, groupMembershipPeriod)}
                        />
                      ))}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </main>
  )
}
