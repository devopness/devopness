import { lazy } from 'react'

const New = lazy(() =>
  import('./Mutate').then((module) => ({
    default: module.MutateSslCertificate,
  }))
)

export default {
  New,
}
