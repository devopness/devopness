import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))

export default {
  New,
  Edit,
}
