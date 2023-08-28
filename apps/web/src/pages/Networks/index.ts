import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Details = lazy(() => import('./Details'))

export const Networks = {
  Summary,
  Details,
}
