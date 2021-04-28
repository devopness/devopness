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

  useEffect(
    function loadProjects() {
      const regexContext = '/projects[/]?$'
      const isProjectsContext = Boolean(
        hookLocation.location.pathname.match(regexContext)
      )
      if (isProjectsContext) {
        fetchProjects()
      }

      return function clearProjects() {
        resetProjects()
      }
    },
    [hookLocation]
  )

  return children
}

export default ProjectsWrapper
