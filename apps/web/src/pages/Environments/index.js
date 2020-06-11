import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Summary = lazy(() => import('./Summary'))
const Edit = lazy(() => import('./Edit'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Summary,
  Edit,
  Details
}
