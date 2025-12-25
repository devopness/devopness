import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateCronJob,
  }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateCronJob,
  }))
)

export default {
  New,
  Edit,
}
