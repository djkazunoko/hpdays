import { Link } from "react-router"
import type { MemberDetail } from "../types/data"
import { toTimelineQueryString } from "../utils/toTimelineQueryString"
import { formatDate } from "./formatDate"
import { formatMembershipDays } from "./formatMembershipDays"
import { formatMembershipPeriod } from "./formatMembershipPeriod"
import type { TimelineLocationState } from "./TimelinePage"

type Props = {
  memberDetail: MemberDetail
}

// そのメンバーを見るために移動するため、タイムラインはそのメンバーの行が見える位置で開く。
const timelineLocationState: TimelineLocationState = { opensAtSelectedMember: true }

export function MemberDetailPage({ memberDetail }: Props) {
  const { member, helloProjectMembershipSummary, groupMembershipSummaries, traineeStartedAt } = memberDetail

  return (
    <main>
      <h1>{member.name}</h1>
      <section>
        <h2>ハロプロ在籍</h2>
        <dl>
          <dt>在籍期間</dt>
          <dd>{formatMembershipPeriod(helloProjectMembershipSummary)}</dd>
          <dt>在籍日数</dt>
          <dd>{formatMembershipDays(helloProjectMembershipSummary)}</dd>
          {traineeStartedAt && (
            <>
              <dt>研修生加入日</dt>
              <dd>{formatDate(traineeStartedAt)}</dd>
            </>
          )}
        </dl>
        <Link to="/rankings">ハロプロ在籍日数ランキング</Link>
        {/* タイムラインでは、このメンバーを選んだ状態で表示する。 */}
        <Link to={{ pathname: "/timelines", search: toTimelineQueryString(member.id, null) }} state={timelineLocationState}>
          ハロプロ在籍年表
        </Link>
      </section>
      <section>
        <h2>グループ在籍</h2>
        <table>
          <thead>
            <tr>
              <th>グループ</th>
              <th>在籍期間</th>
              <th>在籍日数</th>
              <th>在籍年表</th>
            </tr>
          </thead>
          <tbody>
            {groupMembershipSummaries.map((groupMembershipSummary) => (
              <tr key={`${groupMembershipSummary.group.id}-${groupMembershipSummary.startedAt}`}>
                {/* グループ名から、そのグループのランキングへ戻れるようにする。 */}
                <td>
                  <Link to={`/rankings/${groupMembershipSummary.group.id}`}>{groupMembershipSummary.group.name}</Link>
                </td>
                <td>{formatMembershipPeriod(groupMembershipSummary)}</td>
                <td>{formatMembershipDays(groupMembershipSummary)}</td>
                <td>
                  {/* 行ごとに同じ文字のリンクが並ぶため、どのグループの年表か分かる名前を付ける。 */}
                  <Link
                    to={{ pathname: `/timelines/${groupMembershipSummary.group.id}`, search: toTimelineQueryString(member.id, null) }}
                    state={timelineLocationState}
                    aria-label={`${groupMembershipSummary.group.name} 在籍年表`}
                  >
                    在籍年表
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
