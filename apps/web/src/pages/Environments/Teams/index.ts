import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() =>
  import('./New').then((module) => ({ default: module.NewTeamMembership }))
)

export default {
  Summary,
  New,
}
