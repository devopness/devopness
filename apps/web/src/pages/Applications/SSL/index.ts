import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))
const RedirectToDetails = lazy(() => import('./RedirectToDetails'))

export default {
  New,
  Details,
  RedirectToDetails,
}
