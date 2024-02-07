import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.ServerSummary }))
)
const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const Setup = lazy(() => import('./Setup'))
const Edit = lazy(() => import('./Edit'))
const NoActiveServers = lazy(() => import('./NoActiveServers'))

export default {
  Summary,
  Details,
  New,
  Setup,
  Edit,
  NoActiveServers,
}
