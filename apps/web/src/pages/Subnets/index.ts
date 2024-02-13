import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.SubnetSummary }))
)
const New = lazy(() =>
  import('./New').then((module) => ({ default: module.SubnetNew }))
)
const RedirectToDetails = lazy(() =>
  import('./RedirectToDetails').then((module) => ({
    default: module.SubnetRedirectToDetails,
  }))
)

export const Subnet = {
  Summary,
  New,
  RedirectToDetails,
}
