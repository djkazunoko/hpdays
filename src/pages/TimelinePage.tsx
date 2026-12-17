import type { CSSProperties } from "react"
import { Link } from "react-router"
import type { Group, TimelineRow } from "../types/data"
import { parseMembershipDate } from "../utils/parseMembershipDate"
import styles from "./TimelinePage.module.css"

type Props = {
  groups: Group[]
  selectedGroup: Group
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

  function getBarStyle(row: TimelineRow): CSSProperties {
    const left = toPercent(toDayNumber(parseMembershipDate(row.startedAt)))
    // 卒業日も在籍に含めるため、卒業日の終わりまで描く。今日より後に卒業する在籍は今日までとする。
    const right = toPercent(row.endedAt ? Math.min(toDayNumber(parseMembershipDate(row.endedAt)) + 1, endDayNumber) : endDayNumber)
    return { left: `${left}%`, width: `${right - left}%` }
  }

  return (
    <main className={styles.page}>
      <h1>{`${selectedGroup.name} 在籍タイムライン`}</h1>
      <nav aria-label="タイムラインの対象">
        <ul>
          {groups.map((group) => (
            <li key={group.id}>
              <Link to={`/timelines/${group.id}`} aria-current={group.id === selectedGroup.id ? "page" : undefined}>
                {group.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className={styles.legend} aria-label="凡例">
        <li className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.active}`} />現役
        </li>
        <li className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.graduated}`} />OG
        </li>
      </ul>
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
                  <span className={`${styles.nameColumn} ${styles.name}`}>{row.member.name}</span>
                  <span className={styles.track}>
                    <span
                      role="img"
                      aria-label={row.isActive ? "現役" : "OG"}
                      className={`${styles.bar} ${row.isActive ? styles.active : styles.graduated}`}
                      style={getBarStyle(row)}
                    />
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
