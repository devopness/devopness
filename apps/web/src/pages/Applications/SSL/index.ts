import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))
const Details = lazy(() => import('./Details'))
const RedirectToDetails = lazy(() => import('./RedirectToDetails'))

export default {
  New,
  Remove,
  Details,
  RedirectToDetails,
}
