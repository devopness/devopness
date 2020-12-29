import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))
const ProgressViewer = lazy(() => import('./ProgressViewer'))

export default {
  New,
  Summary,
  Details,
  ProgressViewer,
}
