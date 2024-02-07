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
const Summary = lazy(() =>
  import('./Summary').then((module) => ({
    default: module.NetworkRulesSummary,
  }))
)
const Details = lazy(() => import('./Details'))

export default {
  New,
  Edit,
  Summary,
  Details,
}
