import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.NetworkSummary }))
)
const Details = lazy(() => import('./Details'))
const New = lazy(() => import('./New'))

export const Networks = {
  Summary,
  Details,
  New,
}
