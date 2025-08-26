import { lazy } from 'react'

const MembersNew = lazy(() =>
  import('./Members/New').then(({ NewMember }) => ({
    default: NewMember,
  }))
)
const Edit = lazy(() =>
  import('./Edit').then((module) => ({
    default: module.EditTeam,
  }))
)
const New = lazy(() => import('./New'))
const Details = lazy(() =>
  import('./Details').then(({ TeamDetails }) => ({
    default: TeamDetails,
  }))
)

export default {
  MembersNew,
  Edit,
  New,
  Details,
}
