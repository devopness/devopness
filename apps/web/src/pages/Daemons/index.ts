import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({ default: module.DaemonForm }))
)
const Edit = lazy(() => import('./Edit'))
const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.DaemonsSummary,
  }))
)
const Details = lazy(() => import('./Details'))

export default {
  New,
  Edit,
  Summary,
  Details,
}
