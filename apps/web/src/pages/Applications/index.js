import { lazy } from 'react'

export const Deployments = lazy(() => import('./Deployments'))

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))

export default {
  Summary,
  New
}
