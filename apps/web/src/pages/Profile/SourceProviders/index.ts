import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))
const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))

export default {
  Summary,
  Details,
  New,
  Remove,
}
