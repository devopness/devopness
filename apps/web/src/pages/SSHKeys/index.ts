import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Details,
}
