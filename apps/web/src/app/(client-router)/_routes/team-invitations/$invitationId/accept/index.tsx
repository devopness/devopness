import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { InvitationAcceptForm } from './-components/InvitationAcceptForm'

export const Route = createFileRoute('/team-invitations/$invitationId/accept/')(
  {
    component: () => {
      const { isLoaded } = useAuth()
      const { invitationId } = useParams({
        from: '/team-invitations/$invitationId/accept/',
      })

      if (!isLoaded) return <LoadingForm />

      return <InvitationAcceptForm invitationId={invitationId} />
    },
    head: () => ({
      meta: [
        { title: 'Accept Invitation - Devopness' },
      ],
    }),
    params: {
      parse: parseParams,
    },
  }
)
