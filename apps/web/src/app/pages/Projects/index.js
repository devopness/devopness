import { lazy } from 'react'

import Summary from './Summary'

const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Edit,
  Summary,
  Details,
}
