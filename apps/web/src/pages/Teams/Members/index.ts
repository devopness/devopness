import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.TeamMemberSummary }))
)
const New = lazy(() => import('./New'))

export default {
  Summary,
  New,
}
