import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.DeploymentsSummary,
  }))
)

export default {
  Summary,
}
