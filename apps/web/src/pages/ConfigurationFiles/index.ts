import { lazy } from 'react'

const Edit = lazy(() => import('./Mutate'))
const New = lazy(() => import('./Mutate'))

export default {
  New,
  Edit,
}
