import { lazy } from 'react'

const Edit = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.VariableFormMutate }))
)
const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.VariablesSummaryPage,
  }))
)
const New = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.VariableFormMutate }))
)
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  New,
  Edit,
  Details,
}
