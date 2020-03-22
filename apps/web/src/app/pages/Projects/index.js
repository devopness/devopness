import { lazy } from 'react'

const New = lazy(() => import("./New"));
const Summary = lazy(() => import("./Summary"));
const Details = lazy(() => import("./Details"));

export default {
  New,
  Summary,
  Details,
}
