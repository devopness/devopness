import { lazy } from 'react'

const ProgressViewer = lazy(() => import('./ProgressViewer'))
const Summary = lazy(() => import('./Summary'))

export default {
  ProgressViewer,
  Summary,
}
