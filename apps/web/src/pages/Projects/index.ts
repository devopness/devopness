import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Edit = lazy(() => import('./Edit'))
const New = lazy(() => import('./New'))

export default {
  Edit,
  New,
  Summary,
}
