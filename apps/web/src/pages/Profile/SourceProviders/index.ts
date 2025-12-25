import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({
    default: module.NewSourceProvider,
  }))
)

export default {
  New,
}
