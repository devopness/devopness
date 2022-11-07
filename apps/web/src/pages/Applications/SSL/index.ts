import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Remove = lazy(() => import('./Remove'))

export default {
  New,
  Remove,
}
