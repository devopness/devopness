import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { InvitationRejectForm } from './-components/InvitationRejectForm'

export const Route = createFileRoute('/team-invitations/$invitationId/reject/')(
  {
    component: () => {
      const { isLoaded } = useAuth()
      const { invitationId } = useParams({
        from: '/team-invitations/$invitationId/reject/',
      })

      if (!isLoaded) return <LoadingForm />

      return <InvitationRejectForm invitationId={invitationId} />
    },
    head: () => ({
      meta: [
        { title: 'Reject Invitation - Devopness' },
      ],
    }),
    params: {
      parse: parseParams,
    },
  }
)
