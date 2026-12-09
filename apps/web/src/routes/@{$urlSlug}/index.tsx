import { useMemo } from 'react'
import { CardContent, CardList, LoadStarship } from '@devopness/ui-react'
import type { CardListProps } from '@devopness/ui-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { CustomDevopnessLink } from 'src/components/NavigationLink/styled'
import { parseParams } from 'src/constants/params'
import type {
  CardContentResourceTypePlural,
  ResourceType,
} from 'src/constants/resourceTypes'
import {
  CARD_CONTENT_PREVIEW_LENGTH,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { useResourceList } from 'src/hooks/useResourceList'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { BannerNotFoundContent as NotFound } from 'src/routing/templates/BannerNotFound'
import { useAuth } from 'src/services/clerk/auth'
import { useOrganization } from 'src/services/hooks/organizations'
import { resolveCardContentProps } from 'src/utils/resolveCardContentProps'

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

  const resourceTypePlurals = useMemo(
    () =>
      organization?.resource_summary?.map(
        ({ resource_type_plural }) =>
          resource_type_plural as CardContentResourceTypePlural
      ) ?? [],
    [organization]
  )

  const resourceLists = useResourceList({
    resourceType: resourceTypePlurals,
    ownerSlug: urlSlug,
    page: 1,
    perPage: CARD_CONTENT_PREVIEW_LENGTH,
  })

  const modulesData = useMemo(() => {
    const summaries = organization?.resource_summary ?? []
    const hasSettings = summaries.some(
      ({ resource_type_plural }) => resource_type_plural === 'settings'
    )

    const summaryWithSettings = hasSettings
      ? summaries
      : [
          ...summaries,
          {
            resource_type: 'organization',
            resource_type_plural: 'settings',
            resource_type_human_readable: 'Settings',
            resource_type_human_readable_plural: 'Settings',
            summary: { count: 1 },
          },
        ]

    return summaryWithSettings.map(
      ({
        resource_type,
        resource_type_plural,
        resource_type_human_readable,
        resource_type_human_readable_plural,
        summary,
      }) => {
        const isProjects = resource_type_plural === 'projects'
        const isSettings = resource_type_plural === 'settings'

        const itemBasePath = isProjects
          ? `/${resource_type_plural}`
          : isSettings
            ? `/@${urlSlug}/edit`
            : `/@${urlSlug}/${resource_type_plural}`

        const customAddPath = isProjects
          ? `/@${urlSlug}/${resource_type_plural}/add`
          : undefined

        const listUrl = isSettings
          ? `/@${urlSlug}/edit`
          : `/@${urlSlug}/${resource_type_plural}/`

        const addUrl = isProjects
          ? {
              to: `/@${urlSlug}/${resource_type_plural}/add`,
              disabled:
                !isLoadingPermissions &&
                !isUserAllowedTo(`${resource_type}:create`),
              disabledTooltip: `You don't have permission to create ${resource_type_human_readable}`,
              tooltip: `Add ${resource_type_human_readable}`,
              as: Link,
            }
          : undefined

        const resourceTypePluralTyped =
          resource_type_plural as CardContentResourceTypePlural
        const { data, isLoading, isError } =
          resourceLists[resourceTypePluralTyped] ?? {}

        return {
          backgroundColor:
            resourceTypeToBackgroundColor[resource_type as ResourceType],
          children: (
            <CardContent
              {...resolveCardContentProps({
                basePath: itemBasePath,
                customAddPath,
                maxLength: CARD_CONTENT_PREVIEW_LENGTH,
                resourceType: isSettings ? 'organization' : resource_type,
                resourceTypeLabelSingular: resource_type_human_readable,
                resourceTypeLabelPlural: resource_type_human_readable_plural,
                resources: data,
                isLoadingResources: isLoading,
                isLoadingPermissions,
                isError,
                isUserAllowedTo,
              })}
              linkAs={CustomDevopnessLink}
            />
          ),
          color: resourceTypeToColor[resource_type as ResourceType],
          footer: isSettings
            ? []
            : [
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
                  linkAs: Link,
                },
              ],
          addUrl,
          icon: isSettings ? 'gear' : resourceTypeToIcon[resource_type as ResourceType],
          indicator: summary.count,
          label: resource_type_human_readable_plural,
          url: {
            target: '_self',
            to: listUrl,
            as: Link,
          },
        } satisfies CardListProps['data'][number]
      }
    )
  }, [
    isLoadingPermissions,
    isUserAllowedTo,
    organization,
    resourceLists,
    urlSlug,
  ])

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
