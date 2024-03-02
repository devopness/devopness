import { lazy } from 'react'

const Details = lazy(() => import('./Details'))
const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))

export default {
  Details,
  New,
  Remove,
}
