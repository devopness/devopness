import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.NetworkSummary }))
)
const New = lazy(() => import('./New'))

export const Networks = {
  Summary,
  New,
}
