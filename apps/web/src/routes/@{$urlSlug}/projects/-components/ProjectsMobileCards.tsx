import {
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link, useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { getTextContent } from 'src/utils/getTextContent'
import { joinPaths } from 'src/utils/joinPaths'

interface OrganizationProjectsMobileCardsProps {
  projects: any[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
  disabledAdd?: boolean
  disabledAddTooltip?: string
  urlSlug: string
}

export function OrganizationProjectsMobileCards({
  projects,
  isLoading,
  pageCount,
  pagination,
  disabledAdd,
  disabledAddTooltip,
  urlSlug,
}: OrganizationProjectsMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardListItem[] = projects.map((project) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      project.name
    )

    return {
      itemKey: project.id,
      headerLabel: 'NAME',
      title: getTextContent(project.name),
      prefixNode,
      prefixBackgroundColor,
      items: [
        ...((project as any).resource_summary?.map((summary: any) => ({
          label: summary.resource_type_human_readable_plural,
          value: (
            <ViewDetailsContent
              navigationComponent={NavigationLink}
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
      viewDetailsLinkAs: Link,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      disabledAdd={disabledAdd}
      disabledAddTooltip={disabledAddTooltip}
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
