import { lazy } from 'react'

const Edit = lazy(() =>
  import('./Edit').then((module) => ({ default: module.EditVariableForm }))
)
const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.VariablesSummary }))
)
const New = lazy(() =>
  import('./New').then((module) => ({ default: module.CreateVariableForm }))
)
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Edit,
  Details,
}
