import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { RouteComponentProps } from '@reach/router'

import { useProjects } from 'src/app/redux/projects'
import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'

interface OpenedProjectWrapperProps extends RouteComponentProps {
  projectId?: string
}

const OpenedProjectWrapper = ({
  children,
  projectId,
}: PropsWithChildren<OpenedProjectWrapperProps>) => {
  const { fetchProject } = useProjects()
  const { location, navigate }: NavigateHistoryProps = useLocation()

  useEffect(
    function loadProject() {
      if (!projectId || isNaN(Number(projectId))) {
        navigate('/404')
      } else {
        const regexContext = '/projects/[0-9]+'
        const isProjectsContext = Boolean(location.pathname.match(regexContext))
        if (isProjectsContext) {
          // TODO: Remove `fechProject` function once all services are converted to SWR
          fetchProject(projectId)
        }
      }
    },
    [
      location,
      navigate,
      projectId,
    ]
  )

  return children
}

export default OpenedProjectWrapper
