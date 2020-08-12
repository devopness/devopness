import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Edit = lazy(() => import('./Edit'))
// const Details = lazy(() => import('./Details'))

export default {
  Summary,
  Edit,
  // Details,
}
