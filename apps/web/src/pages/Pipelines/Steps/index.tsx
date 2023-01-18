import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))

export default {
  Summary,
  New,
  Remove,
}
