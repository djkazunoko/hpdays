import { Fragment, useEffect, useRef, type CSSProperties } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import type { Group, MembershipPeriod, MembershipSummary, Timeline, TimelineRow } from "../types/data"
import { parseMembershipDate } from "../utils/parseMembershipDate"
import { toIsoDateString } from "../utils/toIsoDateString"
import { toRankingQueryString } from "../utils/toRankingQueryString"
import { toTimelineQueryString } from "../utils/toTimelineQueryString"
import { DateFieldset } from "./DateFieldset"
import { formatDate } from "./formatDate"
import { formatMembershipDays } from "./formatMembershipDays"
import { formatMembershipPeriod } from "./formatMembershipPeriod"
import styles from "./TimelinePage.module.css"

// タイムラインへのリンクに付けるstate。選択中のメンバーの行が見える位置で開く場合に指定する。
export type TimelineLocationState = {
  opensAtSelectedMember: true
}

type Props = {
  groups: Group[]
  // nullの場合はHello! Project全体を表す。
  selectedGroup: Group | null
  timeline: Timeline
  // 時間軸は、この日の年の初めから描く。
  minDate: Date
  today: Date
}

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000

// サマータイムなどで1日の長さが変わっても位置がずれないよう、UTCの同じ年月日で日数を数える。
function toDayNumber(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MILLISECONDS_PER_DAY
}

export function TimelinePage({ groups, selectedGroup, timeline, minDate, today }: Props) {
  const { rows, selectedRow, overlappingMemberCount, selectedDate, activeMemberCountOnSelectedDate } = timeline
  const selectedMemberId = selectedRow?.member.id ?? null
  const navigate = useNavigate()
  const selectedBarRef = useRef<HTMLSpanElement>(null)

  const locationState = useLocation().state as TimelineLocationState | null
  const opensAtSelectedMember = locationState?.opensAtSelectedMember === true

  // 行の選択や対象の切り替えではstateが付かないため、押した行や見出しの位置は動かない。
  useEffect(() => {
    if (opensAtSelectedMember) selectedBarRef.current?.scrollIntoView({ block: "center", inline: "start" })
  }, [opensAtSelectedMember])

  const startYear = minDate.getFullYear()
  const endYear = today.getFullYear()
  const years = Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index)
  // スマートフォンの幅では、6年分以上を1年ごとに表示すると数字が重なるため、偶数の年だけにする。
  const labeledYears = years.length >= 6 ? years.filter((year) => year % 2 === 0) : years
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

  function getPeriodStyle(membershipPeriod: MembershipPeriod): CSSProperties {
    const { start, end } = getDayRange(membershipPeriod)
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

  // 日付を選ぶと、メンバーの選択は外れる。
  // 日付を何度変えても「戻る」1回で前の画面に戻れるよう、履歴を置き換える。
  function selectDate(date: Date) {
    navigate({ search: toTimelineQueryString(null, date) }, { replace: true })
  }

  // グループ別では行の期間がグループ在籍そのもののため、ハロプロの在籍はHello! Project全体のときだけ加える。
  const selectedMemberships: { label: string; membershipSummary: MembershipSummary }[] = selectedRow
    ? [
        ...(selectedGroup ? [] : [{ label: "ハロプロ", membershipSummary: selectedRow }]),
        ...selectedRow.groupMembershipSummaries.map((groupMembershipSummary) => (
          { label: groupMembershipSummary.group.name, membershipSummary: groupMembershipSummary }
        )),
      ]
    : []

  // どの対象の年表かをページの見出しに頼らず読み取れるよう、人数や案内の文に対象の名前を入れる。
  const targetName = selectedGroup?.name ?? "ハロプロ"
  // 活動を終了したグループだけに在籍した人は載せていないため、Hello! Project全体では「掲載メンバー」とし、
  // 全員の人数と受け取られないようにする。
  const memberCountLabel = selectedDate
    ? `${formatDate(toIsoDateString(selectedDate))}に${targetName}に在籍していた${selectedGroup ? "" : "掲載"}メンバー`
    : `${targetName}の${selectedGroup ? "歴代" : "掲載"}メンバー`

  const targetOptions: { group: Group | null; label: string; pathname: string }[] = [
    { group: null, label: "ハロプロ全体", pathname: "/timelines" },
    ...groups.map((group) => ({ group, label: group.name, pathname: `/timelines/${group.id}` })),
  ]

  return (
    <main className={styles.page}>
      <h1>{selectedGroup ? `${selectedGroup.name} 在籍年表` : "ハロプロ在籍年表"}</h1>
      {/* ランキングではメンバーを選べないため、日付だけを引き継ぐ。 */}
      <Link
        to={{
          pathname: selectedGroup ? `/rankings/${selectedGroup.id}` : "/rankings",
          search: toRankingQueryString("all", selectedDate),
        }}
      >
        {selectedGroup ? `${selectedGroup.name} 在籍日数ランキング` : "ハロプロ在籍日数ランキング"}
      </Link>
      <DateFieldset legend={`この日に${targetName}に在籍していたメンバー`} date={selectedDate} minDate={minDate} today={today} onSelect={selectDate}>
        {/* 今日を始点にし、そこから年・月・日を選び直せるようにする。 */}
        {selectedDate
          ? <Link to={{ search: toTimelineQueryString(null, null) }} replace>指定を解除</Link>
          : <Link to={{ search: toTimelineQueryString(null, today) }} replace>日付を指定する</Link>}
      </DateFieldset>
      <nav aria-label="年表の対象">
        <ul>
          {targetOptions.map((targetOption) => (
            <li key={targetOption.pathname}>
              {/* 対象を切り替えても、選択中のメンバーまたは指定日は引き継ぐ。切り替え先で選べない場合は、ルート定義でURLを書き換える。 */}
              <Link
                to={{ pathname: targetOption.pathname, search: toTimelineQueryString(selectedMemberId, selectedDate) }}
                aria-current={targetOption.group?.id === selectedGroup?.id ? "page" : undefined}
              >
                {targetOption.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* グループ別ではバー全体がグループ在籍期間のため、細い線の部分がなく凡例を表示しない。 */}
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
      {/* メンバーを選択中も同じ内容を表示し、選んだときに年表の位置がずれないようにする。
          日付を指定しているときは、人数をその日に在籍していた人数に替える。 */}
      <div className={styles.summary}>
        <p className={styles.memberCount}>
          {memberCountLabel}：
          <strong>{activeMemberCountOnSelectedDate ?? rows.length}人</strong>
        </p>
        <p>名前やバーを押すと、{targetName}の在籍期間が重なるメンバーが分かります。</p>
      </div>
      <div className={styles.scroller}>
        {/* 1年あたりの最小幅を確保するため、年数をCSSに渡す。 */}
        <div className={styles.timeline} style={{ "--year-count": years.length } as CSSProperties}>
          <div className={styles.axis}>
            <div className={styles.nameColumn} />
            <ol className={styles.years} aria-label="年">
              {labeledYears.map((year) => (
                <li key={year} className={styles.year} style={{ left: `${toPercent(toDayNumber(new Date(year, 0, 1)))}%` }}>
                  {year}
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.body}>
            {/* 補助線と選んだメンバーの帯は行ごとに作らず、全行に重ねて1組だけ描く。 */}
            <div className={styles.overlay} aria-hidden="true">
              {years.map((year) => (
                <span key={year} className={styles.gridLine} style={{ left: `${toPercent(toDayNumber(new Date(year, 0, 1)))}%` }} />
              ))}
              {selectedRow && <span className={styles.selectionBand} style={getPeriodStyle(selectedRow)} />}
            </div>
            <ol className={styles.rows} aria-label="メンバー">
              {rows.map((row) => {
                const isSelected = row.relationToSelectedMember === "self"
                const rowClassNames = [
                  styles.row,
                  row.isActive && styles.activeRow,
                  (row.relationToSelectedMember === "notOverlapping" || row.isActiveOnSelectedDate === false) && styles.dimmed,
                ].filter(Boolean)
                return (
                  <li key={row.member.id}>
                    {/* 行を押すとそのメンバーを選び、選択中の行をもう一度押すと選択を解除する。
                        選んだメンバーと在籍期間が重ならないメンバーと、指定日に在籍していなかったメンバーは、薄く表示する。
                        何人か見比べた後でも「戻る」1回で前の画面に戻れるよう、選択と解除では履歴を置き換える。 */}
                    <Link
                      to={{ search: toTimelineQueryString(isSelected ? null : row.member.id, null) }}
                      replace
                      aria-current={isSelected ? "true" : undefined}
                      className={rowClassNames.join(" ")}
                    >
                      <span className={`${styles.nameColumn} ${styles.name}`}>
                        {row.member.name}
                        {/* 歴代メンバーの多いグループでは現役が少なく、注目されるため、OGではなく現役に印を付ける。 */}
                        {row.isActive && <span className={styles.activeLabel}>現役</span>}
                      </span>
                      <span className={styles.track}>
                        {/* 卒業日が決まっていても、卒業日を迎えるまでは現役のため「現在」とする。 */}
                        <span
                          ref={isSelected ? selectedBarRef : undefined}
                          role="img"
                          aria-label={`${formatDate(row.startedAt)}〜${row.isActive || !row.endedAt ? "現在" : formatDate(row.endedAt)}`}
                          className={styles.bar}
                          style={getPeriodStyle(row)}
                        >
                          {row.groupMembershipSummaries.map((groupMembershipSummary) => (
                            <span
                              key={`${groupMembershipSummary.group.id}-${groupMembershipSummary.startedAt}`}
                              className={styles.groupMembership}
                              style={getGroupMembershipStyle(row, groupMembershipSummary)}
                            />
                          ))}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
            {/* 在籍していたメンバーのバーと交わるところが見えるよう、行の後に置いてバーの上に重ねる。
                その日に加入・卒業したメンバーのバーとも交わるよう、1日の中央に引く。 */}
            {selectedDate && (
              <div className={styles.overlay} aria-hidden="true">
                <span className={styles.selectedDateLine} style={{ left: `${toPercent(toDayNumber(selectedDate) + 0.5)}%` }} />
              </div>
            )}
          </div>
        </div>
      </div>
      {selectedRow && (
        <section className={styles.floatingPanel} aria-label="選択中のメンバー">
          <h2 className={styles.selectedMemberName}>{selectedRow.member.name}</h2>
          <dl className={styles.selectedMemberMemberships}>
            {selectedMemberships.map(({ label, membershipSummary }) => (
              <Fragment key={`${label}-${membershipSummary.startedAt}`}>
                <dt>{label}</dt>
                <dd>
                  {/* 幅が足りないときは、日付の途中ではなく在籍日数の前で折り返す。 */}
                  <span>{formatMembershipPeriod(membershipSummary)}</span>
                  <span>（{formatMembershipDays(membershipSummary)}）</span>
                </dd>
              </Fragment>
            ))}
          </dl>
          <p className={styles.overlappingMemberCount}>
            {targetName}の在籍期間が重なるメンバー：{overlappingMemberCount}人
          </p>
          <div className={styles.selectedMemberLinks}>
            <Link to={`/members/${selectedRow.member.id}`}>メンバー詳細</Link>
            <Link to={{ search: toTimelineQueryString(null, null) }} replace>選択を解除</Link>
          </div>
        </section>
      )}
      {selectedDate && (
        <section className={`${styles.floatingPanel} ${styles.selectedDate}`} aria-label="指定中の日付">
          <p className={styles.selectedDateMessage}>{memberCountLabel}：{activeMemberCountOnSelectedDate}人</p>
          <Link to={{ search: toTimelineQueryString(null, null) }} replace className={styles.clearLink}>指定を解除</Link>
        </section>
      )}
    </main>
  )
}
