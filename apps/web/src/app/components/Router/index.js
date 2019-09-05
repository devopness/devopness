import useAuth from 'app/redux/auth'
import useProjects from 'app/redux/projects'

import { useWrappers } from 'app/helpers/redux'
import Component from './component'

export default useWrappers(
  useAuth,
  useProjects,
)(Component)
