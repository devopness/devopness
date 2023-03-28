import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  Details,
}
