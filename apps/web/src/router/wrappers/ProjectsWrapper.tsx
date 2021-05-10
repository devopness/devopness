import { PropsWithChildren, useEffect } from 'react'
import { RouteComponentProps } from '@reach/router'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import { useProjects } from 'src/app/redux/projects'

const ProjectsWrapper = ({
  children,
}: PropsWithChildren<RouteComponentProps>) => {
  const { projects, resetProjects, fetchProjects } = useProjects()
  const [, setPersistedOnboarding] = usePersistedLocalStorage(
    'on_boarding',
    'false'
  )
  const { navigate, location }: NavigateHistoryProps = useLocation()

  useEffect(() => {
    if (projects.data) {
      const hasProjects = Boolean(projects.data.length)

      if (!hasProjects) {
        setPersistedOnboarding('true')
        navigate(`/projects/add/`)
      } else {
        setPersistedOnboarding('false')
      }
    }
  }, [projects.data])

  useEffect(
    function loadProjects() {
      const regexContext = '/projects[/]?$'
      const isProjectsContext = Boolean(location.pathname.match(regexContext))
      if (isProjectsContext) {
        fetchProjects()
      }

      return function clearProjects() {
        resetProjects()
      }
    },
    [location]
  )

  return children
}

export default ProjectsWrapper
