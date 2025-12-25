import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutatePipeline,
  }))
)
const Edit = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutatePipeline,
  }))
)
const Run = lazy(() =>
  import('./Run').then((module) => ({
    default: module.RunPipeline,
  }))
)

export default {
  New,
  Edit,
  Run,
}
