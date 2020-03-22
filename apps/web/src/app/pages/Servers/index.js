import { lazy } from 'react'

const New = lazy(() => import("./New"));
const Summary = lazy(() => import("./Summary"));


export default {
  New,
  Summary,
}
