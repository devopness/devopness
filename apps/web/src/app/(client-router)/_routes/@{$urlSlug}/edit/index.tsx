import { useEffect, useRef } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useNotifications } from 'src/hooks/notification'
import { useIsOrganizationOwner } from 'src/hooks/useIsOrganizationOwner'
import { useAuth } from 'src/services/clerk/auth'
import { Redirect } from 'src/utils/router-redirect'

import { OrganizationForm } from '../../organizations/-components/OrganizationForm'

const headMetadata = {
  meta: [
    {
      title: 'Edit Organization - Devopness',
      name: 'description',
      content: 'Edit your organization details.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/edit/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug } = Route.useParams()
  const { notifyError } = useNotifications()
  const hasNotifiedRef = useRef(false)

  const {
    data: isOrganizationOwner,
    isLoading: isCheckingOwnership,
    isError: isOwnershipCheckError,
  } = useIsOrganizationOwner(urlSlug)

  const shouldRedirect =
    isLoaded &&
    !isCheckingOwnership &&
    (isOwnershipCheckError || !isOrganizationOwner)

  useEffect(() => {
    if (shouldRedirect && !hasNotifiedRef.current) {
      hasNotifiedRef.current = true
      notifyError('You do not have permission to edit this organization.')
    }
  }, [
    shouldRedirect,
    notifyError,
  ])

  if (!isLoaded || isCheckingOwnership) {
    return <LoadStarship />
  }

  if (shouldRedirect) {
    return (
      <Redirect
        to={`/@${urlSlug}`}
        replace
      />
    )
  }

  return (
    <OrganizationForm
      mode="edit"
      urlSlug={urlSlug}
    />
  )
}
