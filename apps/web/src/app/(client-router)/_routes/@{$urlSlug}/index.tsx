import { useMemo } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import type { CardListProps } from 'src/components/CardList'
import { CardContent, CardList } from 'src/components/CardList'
import { parseParams } from 'src/constants/params'
import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useAuth } from 'src/services/clerk/auth'
import { useOrganization } from 'src/services/hooks/organizations'

const headMetadata = {
  meta: [
    {
      title: 'Organizations - Devopness',
      name: 'description',
      content: 'Manage your organizations on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/')({
  head: () => headMetadata,
  component: RouteComponent,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug } = Route.useParams()

  const {
    data: organization,
    isLoading: isLoadingOrganization,
    error: isErrorOrganization,
  } = useOrganization({
    organizationId: urlSlug,
  })

  const { isLoading: isLoadingPermissions, isUserAllowedTo } =
    useUserPermissions({ organizationId: urlSlug })

  const modulesData = useMemo(
    () =>
      organization?.resource_summary?.map(
        ({
          resource_type,
          resource_type_plural,
          resource_type_human_readable,
          resource_type_human_readable_plural,
          summary,
        }) => {
          const isProjects = resource_type_plural === 'projects'

          const itemBasePath = isProjects
            ? `/${resource_type_plural}/`
            : `/@${urlSlug}/${resource_type_plural}/`

          const customAddPath = isProjects
            ? `/@${urlSlug}/${resource_type_plural}/add`
            : undefined

          const listUrl = `/@${urlSlug}/${resource_type_plural}/`

          const addUrl = {
            to: `/@${urlSlug}/${resource_type_plural}/add`,
            disabled:
              !isLoadingPermissions &&
              !isUserAllowedTo(`${resource_type}:create`),
            disabledTooltip: `You don't have permission to create ${resource_type_human_readable}`,
            tooltip: `Add ${resource_type_human_readable}`,
          }

          return {
            backgroundColor:
              resourceTypeToBackgroundColor[resource_type as ResourceType],
            children: (
              <CardContent
                basePath={itemBasePath}
                customAddPath={customAddPath}
                parentResourceId={urlSlug}
                parentResourceType={'organization'}
                resourceTypePlural={resource_type_plural as ResourceTypePlural}
              />
            ),
            color: resourceTypeToColor[resource_type as ResourceType],
            footer: [
              {
                label: {
                  content: 'view all',
                  style: {
                    fontSize: '0.813rem',
                  },
                },
                url: {
                  target: '_self',
                  to: listUrl,
                },
              },
            ],
            addUrl,
            icon: resourceTypeToIcon[resource_type as ResourceType],
            indicator: summary.count,
            label: resource_type_human_readable_plural,
            url: {
              target: '_self',
              to: listUrl,
            },
          } satisfies CardListProps['data'][number]
        }
      ) ?? [],
    [
      isLoadingPermissions,
      isUserAllowedTo,
      organization,
      urlSlug,
    ]
  )

  if (!isLoaded) {
    return <LoadStarship />
  }

  if (isErrorOrganization) {
    return <NotFound />
  }

  return (
    <CardList
      data={modulesData}
      loadingCardsCount={modulesData.length}
      isLoading={isLoadingOrganization}
      isError={isErrorOrganization}
    />
  )
}
