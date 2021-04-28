import { PropsWithChildren, useEffect } from 'react'
import { RouteComponentProps } from '@reach/router'

import { useProjects } from 'src/app/redux/projects'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedProjectWrapperProps extends RouteComponentProps {
  projectId?: string
}

const OpenedProjectWrapper = ({
  children,
  projectId,
}: PropsWithChildren<OpenedProjectWrapperProps>) => {
  const { fetchProject, resetOpenedProject } = useProjects()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadProject() {
      if (!projectId || isNaN(Number(projectId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/projects/[0-9]+'
        const isProjectsContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isProjectsContext) {
          fetchProject(projectId)
        }
      }

      return function cleanupProject() {
        resetOpenedProject()
      }
    },
    [hookLocation, projectId]
  )

  return children
}

export default OpenedProjectWrapper
