import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const Archive = lazy(() => import('./Archive'))
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Modules = lazy(() => import('./Modules'))
const Remove = lazy(() => import('./Remove'))
const Unarchive = lazy(() => import('./Unarchive'))

export default {
  Summary,
  Archive,
  New,
  Edit,
  Modules,
  Remove,
  Unarchive,
}
