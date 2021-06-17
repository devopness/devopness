import { PropsWithChildren, useEffect } from 'react'
import { RouteComponentProps } from '@reach/router'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import { useInvitations } from 'src/redux/invitations'
import { useEnvironments } from 'src/redux/environments'

interface EnvironmentInvitationsProps extends RouteComponentProps {
  environmentId: string
}

const EnvironmentInvitationsWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentInvitationsProps>) => {
  const { openedEnvironment } = useEnvironments()
  const {
    fetchEnvironmentInvitations,
    resetEnvironmentInvitationsData,
  } = useInvitations()
  const { location }: NavigateHistoryProps = useLocation()

  useEffect(
    function loadProjects() {
      const environmentData = openedEnvironment.data

      const regexContext = '/projects/[0-9]+/environments/[0-9]+/members[/]?$'
      const isEnvironmentInvitationsContext = Boolean(
        location.pathname.match(regexContext)
      )

      if (environmentData && isEnvironmentInvitationsContext && environmentId) {
        fetchEnvironmentInvitations(Number(environmentId))
      }

      return function clearProjects() {
        resetEnvironmentInvitationsData()
      }
    },
    [openedEnvironment.data, location, environmentId]
  )

  return children
}

export default EnvironmentInvitationsWrapper
