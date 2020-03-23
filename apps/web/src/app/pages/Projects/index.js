import { lazy } from 'react'

import Summary from './Summary'

const New = lazy(() => import('./New'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Summary,
  Details,
}
