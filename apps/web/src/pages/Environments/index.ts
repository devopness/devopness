import { lazy } from 'react'

const Summary = lazy(() => import('./Summary'))
const New = lazy(() => import('./New'))
const Edit = lazy(() => import('./Edit'))
const Modules = lazy(() => import('./Modules'))
const Remove = lazy(() => import('./Remove'))

export default {
  Summary,
  New,
  Edit,
  Modules,
  Remove,
}
