import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.TeamMemberSummary }))
)
const New = lazy(() =>
  import('./New').then((module) => ({ default: module.NewMember }))
)

export default {
  Summary,
  New,
}
