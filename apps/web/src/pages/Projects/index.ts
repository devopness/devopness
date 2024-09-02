import { lazy } from 'react'

const Dashboard = lazy(() =>
  import('./Dashboard').then((module) => ({ default: module.ProjectDashboard }))
)
const Edit = lazy(() => import('./Edit'))
const New = lazy(() => import('./New'))
const Summary = lazy(() => import('./Summary'))

export default {
  Dashboard,
  Edit,
  New,
  Summary,
}
