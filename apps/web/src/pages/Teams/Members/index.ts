import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Remove,
  Details,
}
