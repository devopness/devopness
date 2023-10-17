import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.ActionsSummary,
  }))
)
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  Details,
}
