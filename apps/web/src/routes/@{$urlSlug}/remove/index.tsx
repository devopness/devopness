import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useOrganization } from 'src/services/hooks/organizations/organization'

const headMetadata = {
  meta: [
    {
      title: 'Remove Organization - Devopness',
      name: 'description',
      content: 'Remove your organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/remove/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug } = useParams({
    from: '/@{$urlSlug}/remove/',
  })
  const {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useOrganization({
    organizationId: urlSlug,
  })

  const organizationResourceContext = {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove: (
      _payload: {
        resourceId: string | number
      },
      _onSuccess: (response: unknown) => void,
      _onError?: (response: unknown) => void
    ) => {
      return remove({ resourceId: urlSlug }, _onSuccess, _onError)
    },
  }

  if (!isLoaded) return <LoadingForm />

  /**
   * Always returns the organizations list after removing an organization.
   */
  const getOrganizationSuccessRedirect = () => '/organizations'

  return (
    <RemoveResourceForm
      collection="organizations"
      collectionId={urlSlug}
      resourceContext={organizationResourceContext}
      cancelRedirect={`/@${urlSlug}`}
      successRedirect={getOrganizationSuccessRedirect}
    />
  )
}
