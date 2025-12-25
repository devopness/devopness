import { lazy } from 'react'

const Archive = lazy(() => import('./Archive'))
const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateEnvironment,
  }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateEnvironment,
  }))
)
const Modules = lazy(() =>
  import('./Modules').then((module) => ({
    default: module.EnvironmentModulesPage,
  }))
)
const Unarchive = lazy(() => import('./Unarchive'))

export default {
  Archive,
  New,
  Edit,
  Modules,
  Unarchive,
}
