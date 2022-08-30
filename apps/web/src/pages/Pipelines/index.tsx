import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Steps = lazy(() => import('./Steps'))

export default {
  Summary,
  New,
  Edit,
  Steps,
}
