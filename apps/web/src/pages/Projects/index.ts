import { lazy } from 'react'

import Summary from './Summary'
const Edit = lazy(() => import('./Edit'))
const New = lazy(() => import('./New'))

export default {
  Edit,
  New,
  Summary,
}
