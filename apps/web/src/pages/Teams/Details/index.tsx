import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { Details} from 'src/components/ViewDetails';
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useTeam from 'src/services/hooks/team'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

type TeamDetailsParams = {
  teamId: string
}
function TeamDetails() {
  const { teamId } = useParams<TeamDetailsParams>()
  const { data: team, isLoading } = useTeam(int(teamId))

  const formatDetailsToComponent = (team: SdkModels.Team | undefined) => {
    const detailsToComponent: Details[] = [
      {
        label: 'Team',
        items: [
          {
            label: 'Name',
            value: team?.name,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(team?.created_at),
          },
          {
            label: 'Last updated',
            value: formatDateTime(team?.updated_at),
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !team) return <Loading />

  return <ViewDetails data={formatDetailsToComponent(team.data)} />
}
export { TeamDetails }
