import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({ default: module.NewCloudProvider }))
)
const Details = lazy(() => import('./Details'))
const Summary = lazy(() => import('./Summary'))
const Remove = lazy(() => import('./Remove'))

export default {
  New,
  Details,
  Summary,
  Remove,
}
