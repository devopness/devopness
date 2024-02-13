import { lazy } from 'react'

const Edit = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.VariableFormMutate }))
)
const New = lazy(() =>
  import('./Mutate').then((module) => ({ default: module.VariableFormMutate }))
)

export default {
  New,
  Edit,
}
