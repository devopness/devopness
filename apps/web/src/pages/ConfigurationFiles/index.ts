import { lazy } from 'react'

const Edit = lazy(() => import('./Edit'))
const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const Remove = lazy(() => import('./Remove'))

export default {
  Summary,
  New,
  Edit,
  Details,
  Remove,
}
