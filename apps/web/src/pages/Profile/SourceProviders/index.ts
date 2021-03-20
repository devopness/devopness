import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))
const New = lazy(() => import('./New'))

export default {
  Summary,
  Details,
  New,
}
