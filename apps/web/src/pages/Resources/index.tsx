import { lazy } from 'react'

const Details = lazy(() =>
  import('src/components/Resources/Details').then((module) => ({
    default: module.ResourceDetails,
  }))
)
const Link = lazy(() =>
  import('./Link').then((module) => ({
    default: module.LinkResource,
  }))
)
const Unlink = lazy(() =>
  import('./Unlink').then((module) => ({
    default: module.UnlinkResource,
  }))
)
const Summary = lazy(() =>
  import('src/components/ResourcesSummary').then((module) => ({
    default: module.ResourcesSummary,
  }))
)
const Remove = lazy(() =>
  import('./Remove').then((module) => ({
    default: module.RemoveResource,
  }))
)

export default {
  Details,
  Summary,
  Link,
  Unlink,
  Remove,
}
