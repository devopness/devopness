import { useMediaQuery } from '@mui/material'
import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { ViewDetailsLoading } from 'src/components/ViewDetails/Loading'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import usePagination from 'src/hooks/usePagination'
import { useAuth } from 'src/services/clerk/auth'
import { useUserTeamInvitations } from 'src/services/hooks/userTeamInvitations'

import { InvitationMobileCards } from './-components/InvitationMobileCards'

const headMetadata = {
  meta: [
    {
      title: 'Teams Invitations - Devopness',
      name: 'description',
      content: 'Manage your teams invitations on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/profile/teams/invitations/')({
  component: () => {
    const { isLoaded } = useAuth()
    const isMobile = useMediaQuery('(max-width:600px)')
    const { pagination, currentPage, setPageCount } = usePagination()

    const {
      data: invitations,
      isLoading,
      pageCount,
    } = useUserTeamInvitations({
      shouldFetch: isMobile,
      page: currentPage ?? 1,
      options: {
        onSuccess: (response) => {
          setPageCount(response.pageCount)
        },
      },
    })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    if (isMobile) {
      return (
        <InvitationMobileCards
          invitations={invitations}
          isLoading={isLoading}
          pageCount={pageCount}
          pagination={pagination}
          emptyTableImage={getImageAssetURLFor('applications_module.svg')}
          emptyTableMessage={`No ${label.userTeamInvitations} found`}
        />
      )
    }

    return <ResourcesSummary resourceType="user-team-invitations" />
  },
  head: () => headMetadata,
})
