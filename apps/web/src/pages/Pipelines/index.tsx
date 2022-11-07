import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Remove = lazy(() => import('./Remove'))
const Steps = lazy(() => import('./Steps/Summary'))

export default {
  Summary,
  New,
  Edit,
  Steps,
  Remove,
}
