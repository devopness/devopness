import { lazy } from 'react'

const Details = lazy(() =>
  import('./Details').then((module) => ({ default: module.ResourceDetails }))
)
const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.ResourcesSummary }))
)

export default {
  Details,
  Summary,
}
