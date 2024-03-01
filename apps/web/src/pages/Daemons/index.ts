import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({ default: module.DaemonForm }))
)
const Edit = lazy(() => import('./Edit'))

export default {
  New,
  Edit,
}
