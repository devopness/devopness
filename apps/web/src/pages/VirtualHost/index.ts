import { lazy } from 'react'

const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateVirtualHostForm,
  }))
)
const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateVirtualHostForm,
  }))
)

export default {
  New,
  Edit,
}
