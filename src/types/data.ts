export type Member = {
  id: string
  name: string
  birthday: string
  // 研修生歴とグループ在籍から導出できない人だけが持つ。H!P在籍期間は getHelloProjectMembershipPeriod で求める。
  helloProjectStartedAt?: string
  helloProjectEndedAt?: string
}

export type Group = {
  id: string
  name: string
}

export type GroupMembership = {
  memberId: string
  groupId: string
  startedAt: string
  endedAt: string | null
}

export type TraineeMembership = {
  memberId: string
  startedAt: string
}

export type RankingEntry = {
  rank: number
  member: Member
  membershipDays: number
  isMinimumMembershipDays: boolean
}

export type MembershipPeriod = {
  startedAt: string
  endedAt: string | null
}

// 在籍期間と、その期間から求めた在籍日数。currentDate時点で現役かどうかを含める。
export type MembershipSummary = MembershipPeriod & {
  membershipDays: number
  isMinimumMembershipDays: boolean
  isActive: boolean
}

export type GroupMembershipSummary = MembershipSummary & {
  group: Group
}

export type MemberDetail = {
  member: Member
  helloProjectMembershipSummary: MembershipSummary
  groupMembershipSummaries: GroupMembershipSummary[]
  // 研修生歴がない場合はnull。
  traineeStartedAt: string | null
}

export type MembershipStatusFilter = "all" | "active" | "graduated"

// タイムラインで選んだメンバーとの関係。本人か、在籍期間が重なるか。
export type RelationToSelectedMember = "self" | "overlapping" | "notOverlapping"

// タイムラインの1行。行の在籍期間をバーにし、そのうちグループに在籍していた期間を濃く描く。
// currentDate時点の在籍日数と現役かどうかを含める。
export type TimelineRow = MembershipSummary & {
  member: Member
  groupMembershipSummaries: GroupMembershipSummary[]
  // メンバーを選んでいない場合はnull。
  relationToSelectedMember: RelationToSelectedMember | null
  // 指定日に在籍していたか。日付を指定していない場合はnull。
  isActiveOnSelectedDate: boolean | null
}

export type Timeline = {
  rows: TimelineRow[]
  // メンバーを選んでいない場合はnull。
  selectedRow: TimelineRow | null
  // 選んだメンバーと在籍期間が重なるメンバーの人数。本人は含めない。メンバーを選んでいない場合はnull。
  overlappingMemberCount: number | null
  // 日付を指定していない場合はnull。メンバーの選択と指定日は、どちらか一方だけになる。
  selectedDate: Date | null
  // 指定日に在籍していたメンバーの人数。日付を指定していない場合はnull。
  activeMemberCountOnSelectedDate: number | null
}
