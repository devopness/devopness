import { PropsWithChildren, useEffect } from 'react'
import { RouteComponentProps } from '@reach/router'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import { useProjects } from 'src/app/redux/projects'

const ProjectsWrapper = ({
  children,
}: PropsWithChildren<RouteComponentProps>) => {
  const { projects, resetProjects, fetchProjects } = useProjects()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(() => {
    if (Array.isArray(projects.data) && projects.data.length === 0) {
      hookLocation.navigate(`/projects/add/`)
    }
  }, [projects.data])

  useEffect(function loadProjects() {
    const pathProjectsContext = '/projects'
    const isProjectsContext = hookLocation.location.href.includes(
      pathProjectsContext
    )
    if (isProjectsContext) {
      fetchProjects()
    }

    return function clearProjects() {
      resetProjects()
    }
  }, [])

  return children
}

export default ProjectsWrapper
