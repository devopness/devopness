import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.ServicesSummary }))
)
const Details = lazy(() => import('./Details'))

export default {
  New,
  Edit,
  Summary,
  Details,
}
