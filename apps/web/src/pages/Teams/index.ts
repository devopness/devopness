import { lazy } from 'react'

const MembersNew = lazy(() => import('./Members/New'))
const MembersSummary = lazy(() => import('./Members/Summary'))
const MembersInvitationSummary = lazy(() => import('./Invitations/Summary'))
const Remove = lazy(() => import('./Remove'))
const Summary = lazy(() => import('./Summary'))
const Edit = lazy(() => import('./Edit'))
const New = lazy(() => import('./New'))

export default {
  MembersNew,
  MembersSummary,
  MembersInvitationSummary,
  Remove,
  Summary,
  Edit,
  New,
}
