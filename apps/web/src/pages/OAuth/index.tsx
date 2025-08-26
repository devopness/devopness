import { lazy } from 'react'

const Authorize = lazy(() =>
  import('./Authorize').then((module) => ({
    default: module.Authorize,
  }))
)

export default {
  Authorize,
}
