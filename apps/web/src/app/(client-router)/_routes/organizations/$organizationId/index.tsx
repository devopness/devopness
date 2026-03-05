import { useEffect } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useOrganization } from 'src/services/hooks/organizations'

const headMetadata = {
  meta: [
    {
      title: 'Organization - Devopness',
      name: 'description',
      content: 'Redirecting to organization.',
    },
  ],
}

// This route exists only as a compatibility layer so `/organizations/:id`
// links can resolve to the human readable slug URL (`/@{urlSlug}`).
// It should stay minimal: fetch org by ID and redirect.
export const Route = createFileRoute('/organizations/$organizationId/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { organizationId } = Route.useParams()
  const navigate = useNavigate()
  const {
    data: organization,
    isLoading,
    isError,
  } = useOrganization({
    organizationId: String(organizationId),
  })

  useEffect(() => {
    if (!organization?.url_slug) return
    // Use a client-side redirect with `replace` so the slug URL becomes
    // the canonical entry in history and any SWR cache continues to be
    // keyed by the slug-based routes instead of the numeric ID path.
    navigate({
      to: '/@{$urlSlug}',
      params: { urlSlug: organization.url_slug },
      replace: true,
    })
  }, [
    organization?.url_slug,
    navigate,
  ])

  if (isLoading) {
    return <LoadStarship />
  }

  if (isError || !organization?.url_slug) {
    return <NotFound />
  }

  return <LoadStarship />
}
