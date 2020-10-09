import { lazy } from 'react'

import Summary from './Summary'
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  Details,
}
