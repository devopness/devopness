import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.MutateSubnet }))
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
