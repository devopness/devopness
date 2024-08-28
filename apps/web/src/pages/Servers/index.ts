import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({ default: module.AddServer }))
)
const Setup = lazy(() => import('./Setup'))
const Edit = lazy(() =>
  import('./Edit').then((module) => ({ default: module.EditServer }))
)
const NoActiveServers = lazy(() => import('./NoActiveServers'))

export default {
  New,
  Setup,
  Edit,
  NoActiveServers,
}
