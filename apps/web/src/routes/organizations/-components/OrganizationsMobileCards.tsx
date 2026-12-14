import type { SdkModels } from '@devopness/sdk-js'
import {
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link, useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { joinPaths } from 'src/utils/joinPaths'

interface OrganizationMobileCardsProps {
  organizations: SdkModels.OrganizationRelation[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
}

export function OrganizationMobileCards({
  organizations,
  isLoading,
  pageCount,
  pagination,
}: OrganizationMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardListItem[] = organizations.map(
    (organization) => {
      const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
        organization.name
      )

      return {
        itemKey: organization.url_slug,
        headerLabel: 'NAME',
        title: organization.name,
        prefixNode,
        prefixBackgroundColor,
        viewDetailsHref: `/@${organization.url_slug}`,
        viewDetailsLinkAs: Link,
        items:
          (organization as any).resource_summary?.map((summary: any) => {
            const isTeams = summary.resource_type_plural === 'team-memberships'
            const resourcePath = isTeams
              ? 'teams'
              : summary.resource_type_plural

            return {
              label: summary.resource_type_human_readable_plural,
              value: (
                <ViewDetailsContent
                  navigationComponent={NavigationLink}
                  isResourceUrl
                  url={joinPaths([
                    '/' as any,
                    `/@${organization.url_slug}` as any,
                    `${resourcePath}` as any,
                  ])}
                  value={summary.summary.count}
                />
              ),
            }
          }) ?? [],
      }
    }
  )

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      onAdd={() => navigate({ to: '/organizations/add' })}
      resourceTypeHumanReadable="Organization"
    />
  )
}
