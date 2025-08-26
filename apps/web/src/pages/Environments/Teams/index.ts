import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({
    default: module.NewTeamMembership,
  }))
)

export default {
  New,
}
