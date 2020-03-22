import { lazy } from 'react';

const New = lazy(() => import("./New"));
const Summary = lazy(() => import("./Summary"));
const Edit = lazy(() => import("./Edit"));

export default {
  New,
  Summary,
  Edit,
}
