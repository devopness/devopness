import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.SSHKeysSummary }))
)
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))

export default {
  Summary,
  New,
  Edit,
}
