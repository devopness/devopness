import React, { useEffect, useMemo, useState } from 'react'

import moment from 'moment'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'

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
        category: 'Team',
        items: [
          {
            label: 'Name',
            value: teamMember?.team?.name,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'User',
        items: [
          {
            label: 'Name',
            value: teamMember?.user.name,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Email',
            value: teamMember?.user.email,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Active',
            value: teamMember?.user.active ? 'Yes' : 'No',
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: teamMember?.user.updated_at
              ? moment(new Date(teamMember?.user.updated_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Created at',
            value: teamMember?.user.created_at
              ? moment(new Date(teamMember?.user.created_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
            type: DetailsItemTypes.Text,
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
