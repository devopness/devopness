import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.ApplicationSummary }))
)
const New = lazy(() =>
  import('./New').then((module) => ({ default: module.NewApplication }))
)
const Edit = lazy(() =>
  import('./Edit').then((module) => ({ default: module.EditApplication }))
)

export default {
  Summary,
  New,
  Edit,
}
