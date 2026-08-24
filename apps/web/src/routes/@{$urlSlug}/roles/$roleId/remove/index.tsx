import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useRole from 'src/services/hooks/role'

const headMetadata = {
  meta: [
    {
      title: 'Remove Role - Devopness',
      name: 'description',
      content: 'Remove a role from the organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/roles/$roleId/remove/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { roleId, urlSlug } = Route.useParams()

  const {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useRole(roleId)

  const roleResourceContext = {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove: (
      _payload: {
        resourceId?: string | number
        teamInvitationId?: string | number
        subResourceId?: string | number
        destroyServerDisk?: boolean
      },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      remove({ resourceId: roleId }, onSuccess, onError)
    },
  }

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <RemoveResourceForm
      collection="roles"
      collectionId={roleId}
      resourceContext={roleResourceContext}
      cancelRedirect={`/@${urlSlug}/roles`}
      fallbackRedirect={`/@${urlSlug}/roles`}
    />
  )
}
