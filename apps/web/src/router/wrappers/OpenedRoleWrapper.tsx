import { PropsWithChildren, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import { useRole } from 'src/redux/roles'

interface OpenedRoleWrapperProps {
  roleId: string
}

const OpenedRoleWrapper = ({
  children,
  roleId,
}: PropsWithChildren<OpenedRoleWrapperProps>) => {
  const { fetchRoleById, resetOpenedRoleData } = useRole()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadRole() {
      if (!roleId || isNaN(Number(roleId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/role/[0-9]+'
        const isRoleContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isRoleContext) {
          fetchRoleById(Number(roleId))
        }
      }
      return function cleanupRole() {
        resetOpenedRoleData()
      }
    },
    [fetchRoleById, hookLocation, resetOpenedRoleData, roleId]
  )

  return children
}

export default OpenedRoleWrapper
