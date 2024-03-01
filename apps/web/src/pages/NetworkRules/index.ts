import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({
    default: module.CreateNetworkRulesForm,
  }))
)
const Edit = lazy(() =>
  import('./Edit').then((module) => ({
    default: module.EditNetworkRulesForm,
  }))
)

export default {
  New,
  Edit,
}
