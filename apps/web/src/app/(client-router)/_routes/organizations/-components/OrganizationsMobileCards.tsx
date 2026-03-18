import type { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'
import { getMiniCardBackground } from 'src/helpers/theme'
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

  const cards: ResourceDataCardProps[] = organizations.map((organization) => {
    const name = organization.name
    const nameHash = name
      .split('')
      .reduce((sum, char) => sum + char.charCodeAt(0), 0)

    const avatarColor = getMiniCardBackground(nameHash)

    return {
      title: name,
      headerLabel: 'NAME',
      prefixNode: name.charAt(0).toUpperCase(),
      prefixBackgroundColor: avatarColor,
      viewDetailsHref: `/@${organization.url_slug}`,
      items:
        (organization as any).resource_summary?.map((summary: any) => {
          const isTeams = summary.resource_type_plural === 'team-memberships'
          const resourcePath = isTeams ? 'teams' : summary.resource_type_plural

          return {
            label: summary.resource_type_human_readable_plural,
            value: (
              <DetailsContent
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
  })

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
