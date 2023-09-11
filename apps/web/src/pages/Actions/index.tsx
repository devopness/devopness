import { lazy } from 'react'

const Summary = lazy(() =>
  import('./Summary').then(({ ActionsSummary }) => ({
    default: ActionsSummary,
  }))
)
const Details = lazy(() => import('./Details'))

export default {
  Summary,
  Details,
}
