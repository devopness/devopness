import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.RolesSummary }))
)
const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const Edit = lazy(() => import('./Edit'))

export default {
  Summary,
  New,
  Details,
  Edit,
}
