import React, { useEffect, useMemo, useState } from 'react'

import moment from 'moment'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import { formatDateTime } from 'src/utils/timeFormatters'

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

interface TeamMemberDetailsProps {
  teamMemberId: string
  teamId: string
}

function TeamMemberDetails({ teamId, teamMemberId }: TeamMemberDetailsProps) {
  const { teamMember, isLoading } = useTeamMember(
    parseInt(teamId),
    parseInt(teamMemberId)
  )
  const [
    teamMemberDetails,
    setTeamMemberDetails,
  ] = useState<Details[]>([])

  const formattedDetailsToComponent = useMemo(
    () => [
      {
        label: 'Team',
        items: [
          {
            label: 'Name',
            value: teamMember?.team?.name,
          },
        ],
      },
      {
        label: 'User',
        items: [
          {
            label: 'Name',
            value: teamMember?.user.name,
          },
          {
            label: 'Email',
            value: teamMember?.user.email,
          },
          {
            label: 'Active',
            value: teamMember?.user.active ? 'Yes' : 'No',
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: teamMember?.user.updated_at
              ? moment(new Date(teamMember?.user.updated_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
          },
          {
            label: 'Created at',
            value: teamMember?.user.created_at
              ? moment(new Date(teamMember?.user.created_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
          },
        ],
      },
    ],
    [
      teamMember,
    ]
  )

  useEffect(() => {
    setTeamMemberDetails(formattedDetailsToComponent)
  }, [
    formattedDetailsToComponent,
    teamMember,
  ])

  if (isLoading) return <Loading />

  return <ViewDetails data={teamMemberDetails} />
}

export default TeamMemberDetails
