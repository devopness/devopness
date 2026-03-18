import type { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'
import { getMiniCardBackground } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

interface ProjectsMobileCardsProps {
  projects: SdkModels.ProjectRelation[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
}

export function ProjectsMobileCards({
  projects,
  isLoading,
  pageCount,
  pagination,
}: ProjectsMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = projects.map((project) => {
    const name = project.name
    const nameHash = name
      .split('')
      .reduce((sum, char) => sum + char.charCodeAt(0), 0)

    const avatarColor = getMiniCardBackground(nameHash)

    return {
      title: name,
      headerLabel: 'NAME',
      prefixNode: name.charAt(0).toUpperCase(),
      prefixBackgroundColor: avatarColor,
      items: [
        {
          label: 'Organization',
          value: project.organization ? (
            <DetailsContent
              isResourceUrl
              url={`/@${project.organization.url_slug}`}
              value={project.organization.name}
            />
          ) : undefined,
        },
        ...((project as any).resource_summary?.map((summary: any) => ({
          label: summary.resource_type_human_readable_plural,
          value: (
            <DetailsContent
              isResourceUrl
              url={joinPaths([
                '/projects',
                String(project.id) as any,
                `${summary.resource_type_plural}` as any,
              ])}
              value={summary.summary.count}
            />
          ),
        })) ?? []),
      ],
      viewDetailsHref: `/projects/${project.id}`,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      onAdd={() => navigate({ to: '/projects/add' })}
      resourceTypeHumanReadable="Project"
    />
  )
}
