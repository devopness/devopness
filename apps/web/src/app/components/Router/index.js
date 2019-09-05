import useAuth from 'app/redux/auth'

import { useWrappers } from 'app/helpers/redux'
import Component from './component'

export default useWrappers(
  useAuth,
)(Component)
