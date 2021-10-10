import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Edit,
  Details,
}
