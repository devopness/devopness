import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateCredential,
  }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateCredential,
  }))
)

export default {
  New,
  Edit,
}
