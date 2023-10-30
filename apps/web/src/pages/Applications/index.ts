import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() =>
  import('./New').then((module) => ({ default: module.NewApplication }))
)
const Edit = lazy(() =>
  import('./Edit').then((module) => ({ default: module.EditApplication }))
)
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Edit,
  Details,
}
