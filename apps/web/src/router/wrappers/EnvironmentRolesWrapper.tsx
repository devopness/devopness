import { PropsWithChildren, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentRolesWrapperProps {
  projectId: string
}

const EnvironmentRolesWrapper = ({
  children,
  projectId,
}: PropsWithChildren<EnvironmentRolesWrapperProps>) => {
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentRoles() {
      if (!projectId || isNaN(Number(projectId))) {
        hookLocation.navigate('/404')
      }
    },
    [hookLocation, projectId]
  )

  return children
}

export default EnvironmentRolesWrapper
