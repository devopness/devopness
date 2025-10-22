import { lazy } from 'react'

import { UnlinkTeamMembership as Unlink } from './Unlink'

const New = lazy(() =>
  import('./New').then((module) => ({
    default: module.NewTeamMembership,
  }))
)

export default {
  New,
  Unlink,
}
