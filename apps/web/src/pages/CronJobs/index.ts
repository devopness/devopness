import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.MutateCronJob }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.MutateCronJob }))
)
const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.CronJobsSummary }))
)
const Details = lazy(() => import('./Details'))

export default {
  New,
  Edit,
  Summary,
  Details,
}
