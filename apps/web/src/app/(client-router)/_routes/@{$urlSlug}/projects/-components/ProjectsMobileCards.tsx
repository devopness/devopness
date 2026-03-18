import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'
import { getMiniCardBackground } from 'src/helpers/theme'
import { getTextContent } from 'src/utils/getTextContent'
import { joinPaths } from 'src/utils/joinPaths'

interface OrganizationProjectsMobileCardsProps {
  projects: any[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
  urlSlug: string
}

export function OrganizationProjectsMobileCards({
  projects,
  isLoading,
  pageCount,
  pagination,
  urlSlug,
}: OrganizationProjectsMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = projects.map((project) => {
    const titleText = getTextContent(project.name)
    const nameHash = titleText
      .split('')
      .reduce((sum: number, char: string) => sum + char.charCodeAt(0), 0)

    return {
      title: titleText,
      headerLabel: 'NAME',
      prefixNode: titleText.charAt(0).toUpperCase(),
      prefixBackgroundColor: getMiniCardBackground(nameHash),
      items: [
        {
          label: 'Organization',
          value: (
            <DetailsContent
              isResourceUrl
              url={`/@${project.organization?.url_slug}`}
              value={project.organization?.name || '-'}
            />
          ),
        },
        ...((project as any).resource_summary?.map((summary: any) => ({
          label: summary.resource_type_human_readable_plural,
          value: (
            <DetailsContent
              isResourceUrl
              url={joinPaths([
                '/',
                'projects',
                String(project.id),
                summary.resource_type_plural,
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
      onAdd={() =>
        navigate({
          to: '/@{$urlSlug}/projects/add',
          params: { urlSlug },
        })
      }
      resourceTypeHumanReadable="Project"
    />
  )
}
