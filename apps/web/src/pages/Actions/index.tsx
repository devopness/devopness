import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.ActionsSummary,
  }))
)
const Details = lazy(() =>
  import('./Details').then((module) => ({
    default: module.ActionDetails,
  }))
)

export default {
  Summary,
  Details,
}
