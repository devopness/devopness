import { PropsWithChildren, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import { useRole } from 'src/redux/roles'

interface EnvironmentRolesWrapperProps {
  projectId: string
}

const EnvironmentRolesWrapper = ({
  children,
  projectId,
}: PropsWithChildren<EnvironmentRolesWrapperProps>) => {
  const { resetRoleData } = useRole()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentRoles() {
      if (!projectId || isNaN(Number(projectId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupEnvironmentRoles() {
        resetRoleData()
      }
    },
    [hookLocation, projectId, resetRoleData]
  )

  return children
}

export default EnvironmentRolesWrapper
