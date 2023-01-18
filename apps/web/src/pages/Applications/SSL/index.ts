import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Remove,
  Details,
}
