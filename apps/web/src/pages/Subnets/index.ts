import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({ default: module.SubnetNew }))
)
const RedirectToDetails = lazy(() =>
  import('./RedirectToDetails').then((module) => ({
    default: module.SubnetRedirectToDetails,
  }))
)

export const Subnet = {
  New,
  RedirectToDetails,
}
