import { lazy } from 'react'

const New = lazy(() =>
  import('./New').then((module) => ({
    default: module.NewMember,
  }))
)

export default {
  New,
}
