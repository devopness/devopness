import { lazy } from 'react'

const New = lazy(() => import('./New'))
const RedirectToDetails = lazy(() => import('./RedirectToDetails'))

export default {
  New,
  RedirectToDetails,
}
