import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then(({ NetworkRulesForm }) => ({
    default: NetworkRulesForm,
  }))
)
const Edit = lazy(() =>
  import('./Edit').then(({ NetworkRulesForm }) => ({
    default: NetworkRulesForm,
  }))
)
const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))

export default {
  New,
  Edit,
  Summary,
  Details,
}
