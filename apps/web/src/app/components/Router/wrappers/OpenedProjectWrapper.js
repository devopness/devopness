import { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import useLocation from 'src/hooks/useLocation'

const OpenedProjectWrapper = ({ children, projectId }) => {
  const { fetchProject, resetOpenedProject } = useProjects()
  const hookLocation = useLocation()

  useEffect(
    function loadProject() {
      // TODO: check if projectId it's not the current opened project, so we don't fetch it again
      if (!projectId || isNaN(projectId)) {
        navigate('/404')
      } else {
        fetchProject(projectId)
      }

      return function cleanupProject() {
        resetOpenedProject()
      }
    },
    [hookLocation, projectId]
  )

  return children
}

OpenedProjectWrapper.propTypes = {
  children: PropTypes.oneOfType([PropTypes.any]),
  components: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
}

export default OpenedProjectWrapper
