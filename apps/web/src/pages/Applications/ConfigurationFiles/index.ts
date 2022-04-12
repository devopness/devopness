import { lazy } from 'react'

const Edit = lazy(() => import('./Edit'))
const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))

export default {
  Summary,
  New,
  Edit,
}
