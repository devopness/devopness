import { lazy } from 'react'

const New = lazy(() => import('./CronJobsForm'))
const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Summary,
  Details
}
