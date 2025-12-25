import { lazy } from 'react'

const Link = lazy(() =>
  import('./Link').then(({ LinkTeamToEnvironment }) => ({
    default: LinkTeamToEnvironment,
  }))
)

const Unlink = lazy(() =>
  import('./Unlink').then(({ UnlinkTeamFromEnvironment }) => ({
    default: UnlinkTeamFromEnvironment,
  }))
)

export const TeamEnvironments = {
  Link,
  Unlink,
}
