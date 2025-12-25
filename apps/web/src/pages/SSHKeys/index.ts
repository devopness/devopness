import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateSshKey,
  }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateSshKey,
  }))
)

export default {
  New,
  Edit,
}
