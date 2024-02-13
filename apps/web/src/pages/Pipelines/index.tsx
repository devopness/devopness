import { lazy } from 'react'

const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Steps = lazy(() => import('./Steps/Summary'))
const Run = lazy(() =>
  import('./Run').then((module) => ({ default: module.RunPipeline }))
)

export default {
  New,
  Edit,
  Steps,
  Run,
}
