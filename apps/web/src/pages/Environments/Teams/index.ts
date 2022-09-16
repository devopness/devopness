import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))

export default {
  Summary,
  New,
}
