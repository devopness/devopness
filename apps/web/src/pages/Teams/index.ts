import { lazy } from 'react'

const NewMembers = lazy(() => import('./Members/New'))
const SummaryMembers = lazy(() => import('./Members/Summary'))
const SummaryInvitations = lazy(() => import('./Invitations/Summary'))
const Remove = lazy(() => import('./Remove'))

export default {
  NewMembers,
  SummaryMembers,
  SummaryInvitations,
  Remove,
}
