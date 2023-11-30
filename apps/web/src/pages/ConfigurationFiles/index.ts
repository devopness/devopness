import { lazy } from 'react'

const Edit = lazy(() => import('./Mutate'))
const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./Mutate'))
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Edit,
  Details,
}
