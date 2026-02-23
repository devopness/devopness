import { lazy } from 'react'

const Edit = lazy(() =>
  import('src/components/Forms/Variables').then((module) => ({
    default: module.MutateVariable,
  }))
)
const New = lazy(() =>
  import('src/components/Forms/Variables').then((module) => ({
    default: module.MutateVariable,
  }))
)

export default {
  New,
  Edit,
}
