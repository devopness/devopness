import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
// const New = lazy(() => import('./NewOld'))
const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const Setup = lazy(() => import('./Setup'))

export default {
  Summary,
  Details,
  New,
  Setup
}
