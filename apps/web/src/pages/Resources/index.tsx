import { lazy } from 'react'

const Details = lazy(() =>
  import('./Details').then((module) => ({ default: module.ResourceDetails }))
)
const Link = lazy(() =>
  import('./Link').then((module) => ({ default: module.LinkResource }))
)
const Unlink = lazy(() =>
  import('./Unlink').then((module) => ({ default: module.UnlinkResource }))
)
const Summary = lazy(() =>
  import('./Summary').then((module) => ({ default: module.ResourcesSummary }))
)

export default {
  Details,
  Summary,
  Link,
  Unlink,
}
