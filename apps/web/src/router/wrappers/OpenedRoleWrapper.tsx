import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'

interface OpenedRoleWrapperProps {
  roleId: string
}

const OpenedRoleWrapper = ({
  children,
  roleId,
}: PropsWithChildren<OpenedRoleWrapperProps>) => {
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadRole() {
      if (!roleId || isNaN(Number(roleId))) {
        hookLocation.navigate('/404')
      }
    },
    [
      hookLocation,
      roleId,
    ]
  )

  return children
}

export default OpenedRoleWrapper
