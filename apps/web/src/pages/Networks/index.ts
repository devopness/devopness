import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateNetwork,
  }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateNetwork,
  }))
)

export const Networks = {
  New,
  Edit,
}
