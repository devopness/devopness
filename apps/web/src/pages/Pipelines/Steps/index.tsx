import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Details,
}
