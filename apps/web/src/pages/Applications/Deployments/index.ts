import { lazy } from 'react'

const ProcessDeploy = lazy(() => import('./ProcessDeploy'))
const Summary = lazy(() => import('./Summary'))

export default {
  ProcessDeploy,
  Summary,
}
