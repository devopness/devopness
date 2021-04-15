import { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import useLocation from 'src/hooks/useLocation'

const ProjectsWrapper = ({ children }) => {
  const { projects, resetProjects, fetchProjects } = useProjects()
  const hookLocation = useLocation()

  useEffect(
    function loadProjects() {
      fetchProjects()
      return function clearProjects() {
        resetProjects()
      }
    },
    [hookLocation]
  )

  useEffect(() => {
    if (!projects.loading && projects.data) {
      if (projects.data?.length === 0) {
        navigate(`/projects/add/`)
      }
    }
  }, [projects.loading, projects.data])

  return children
}

ProjectsWrapper.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
  components: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
}

export default ProjectsWrapper
