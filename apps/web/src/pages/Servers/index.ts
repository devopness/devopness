import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({
    default: module.AddServer,
  }))
)
const Connect = lazy(() => import('./Connect'))
const Edit = lazy(() =>
  import('./Edit').then((module) => ({
    default: module.EditServer,
  }))
)
const NoActiveServers = lazy(() => import('./NoActiveServers'))

export default {
  Connect,
  Edit,
  New,
  NoActiveServers,
}
