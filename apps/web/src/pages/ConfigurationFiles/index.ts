import { lazy } from 'react'

const Edit = lazy(() => import('src/components/Forms/ConfigurationFiles'))
const New = lazy(() => import('src/components/Forms/ConfigurationFiles'))

export default {
  New,
  Edit,
}
