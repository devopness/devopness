import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const Edit = lazy(() => import('./Edit'))

export default {
  Summary,
  New,
  Details,
  Edit,
}
