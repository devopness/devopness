import { lazy } from 'react'

const Edit = lazy(() => import('./Edit'))
const New = lazy(() => import('./New'))

export default {
  Edit,
  New
}
