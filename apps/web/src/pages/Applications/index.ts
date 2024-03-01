import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({ default: module.NewApplication }))
)
const Edit = lazy(() =>
  import('./Edit').then((module) => ({ default: module.EditApplication }))
)

export default {
  New,
  Edit,
}
