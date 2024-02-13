import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.ServerSummary }))
)
const New = lazy(() => import('./New'))
const Setup = lazy(() => import('./Setup'))
const Edit = lazy(() => import('./Edit'))
const NoActiveServers = lazy(() => import('./NoActiveServers'))

export default {
  Summary,
  New,
  Setup,
  Edit,
  NoActiveServers,
}
