import { lazy } from 'react'

const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateVariable,
  }))
)
const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateVariable,
  }))
)

export default {
  New,
  Edit,
}
