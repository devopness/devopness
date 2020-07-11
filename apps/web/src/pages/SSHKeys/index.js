import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const Summary = lazy(() => import('./Summary'))

export default {
  New,
  Details,
  Summary,
}
