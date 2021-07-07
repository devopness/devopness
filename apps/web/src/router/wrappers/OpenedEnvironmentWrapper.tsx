import { PropsWithChildren, useEffect } from 'react'

import { useEnvironments } from '../../redux/environments'
import { useProfile } from '../../app/redux/profile'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedEnvironmentWrapperProps {
  projectId: number
  environmentId: number
}

const OpenedEnvironmentWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<OpenedEnvironmentWrapperProps>) => {
  const {
    openedEnvironment,
    fetchEnvironmentById,
    resetEnvironmentData,
  } = useEnvironments()
  const { profile } = useProfile()

  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(() => {
    const environmentData = openedEnvironment.data
    const profileData = profile.data

    if (environmentData !== null && profileData !== null) {
      const isOwner = profileData.id === environmentData.created_by_user?.id

      const regexContextAdd =
        '/projects/[0-9]+/environments/[0-9]+/members/add[/]?$'
      const isEnvironmentInvitationsAddContext = Boolean(
        location.pathname.match(regexContextAdd)
      )

      const ownerOnlyAccess = Boolean(isEnvironmentInvitationsAddContext)

      if (!isOwner && ownerOnlyAccess) {
        hookLocation.navigate('/projects')
      }
    }
  }, [openedEnvironment.data, profile.data])

  useEffect(
    function loadEnvironment() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/environments/[0-9]+'
        const isEnvironmentContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isEnvironmentContext && environmentId) {
          fetchEnvironmentById(environmentId)
        }
      }

      return function cleanupEnvironment() {
        resetEnvironmentData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default OpenedEnvironmentWrapper
