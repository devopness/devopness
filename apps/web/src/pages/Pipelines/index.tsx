import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.PipelinesSummaryPage,
  }))
)
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Steps = lazy(() => import('./Steps/Summary'))
const Details = lazy(() => import('./Details'))
const Run = lazy(() =>
  import('./Run').then((module) => ({ default: module.RunPipeline }))
)

export default {
  Summary,
  New,
  Edit,
  Steps,
  Details,
  Run,
}
