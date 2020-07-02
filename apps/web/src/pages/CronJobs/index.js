import { lazy } from 'react'

const New = lazy(() => import('./CronJobsForm'))
const Summary = lazy(() => import('./Summary'))

export default {
  New,
  Summary,
}
