import { lazy } from 'react'

const MembersNew = lazy(() => import('./Members/New'))
const MembersSummary = lazy(() =>
  import('./Members/Summary').then((module) => ({
    default: module.TeamMemberSummary,
  }))
)
const MembersInvitationSummary = lazy(() => import('./Invitations/Summary'))
const Summary = lazy(() => import('./Summary'))
const Edit = lazy(() => import('./Edit'))
const New = lazy(() => import('./New'))

export default {
  MembersNew,
  MembersSummary,
  MembersInvitationSummary,
  Summary,
  Edit,
  New,
}
