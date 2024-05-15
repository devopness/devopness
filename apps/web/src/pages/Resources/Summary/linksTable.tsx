import React, { useEffect } from 'react'

import { ResourceName } from './utils'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceType } from 'src/constants/resourceTypes'
import { resourceTypePluralOptions } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import usePagination from 'src/hooks/usePagination'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import type { UseResourceLinksByLinkTypeDataProps } from 'src/services/hooks/resourceLinksByLinkType'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type ResourceLinksTableProps = {
  linkType: 'parent' | 'child'
  label?: string
  resourceType: UseResourceLinksByLinkTypeDataProps['resourceType']
  resourceId: UseResourceLinksByLinkTypeDataProps['resourceId']
  operation?: 'unlinked' | 'removed'
  shouldRenderWithEmptyData?: boolean
  // TODO: fix this, because is just a workaround to know if the table has data
  // the better practice is the 'ResourceLinksTable' receive your data on props
  // like a 'Dependency Injection'
  onHasData?: (hasData: boolean) => void
  basePath: string
}

const HEADER_TITLE = {
  parent: 'DEPENDS ON',
  child: 'DEPENDENCIES',
} as const

const EMPTY_DATA_MESSAGE = {
  parent: 'This resource does not have any resources it depends on',
  child: 'This resource does not have any resources as dependencies',
} as const

function ResourceLinksTable({
  linkType,
  label: columnLabel,
  resourceType: resourceTypePlural,
  resourceId,
  operation = 'unlinked',
  shouldRenderWithEmptyData = true,
  onHasData,
  basePath,
}: ResourceLinksTableProps) {
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const { pageCount, data, isLoading } = useResourceLinksByLinkType(
    {
      resourceType: resourceTypePlural,
      resourceId,
      linkType,
      page: currentPage,
    },
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )

  const tableData = data
    .map((resource) => ({
      id: resource.linked_resource_data.id,
      name: resource.linked_resource_data.name,
      typeHumanReadable: resource.resource_type_human_readable,
      type: resource.resource_type as ResourceType,
      canBeUnlinked: resource.can_be_unlinked,
    }))
    // If operation is unlinked, filter only the resources that can be unlinked
    // If operation is removed, filter only the resources that can not be unlinked
    .filter(({ canBeUnlinked }) =>
      operation === 'unlinked'
        ? canBeUnlinked === true
        : canBeUnlinked === false
    )

  const isEmptyData = !tableData.length

  useEffect(() => {
    if (onHasData) {
      onHasData(!isEmptyData)
    }
  }, [
    onHasData,
    isEmptyData,
  ])

  if (!isDefined(resourceTypePlural)) return <></>
  if (!resourceTypePluralOptions.includes(resourceTypePlural)) return <></>

  return (
    <ConditionalComponent
      condition={
        isEmptyData ? shouldRenderWithEmptyData : Boolean(tableData.length)
      }
    >
      <ResourceSummaryTable
        data={tableData.map((data) => ({
          ...data,
          projectId: undefined,
          name: ResourceName({
            name: data.name,
            resourceType: `${data.type}s`,
            detailsPageUrl: joinPaths([
              basePath as '/projects/:projectId/environments/:environmentId',
              `${data.type}s` as const,
              String(data.id) as ':resourceId',
            ]),
          }),
        }))}
        navigateCallback={() => {}}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        emptyTableMessage={EMPTY_DATA_MESSAGE[linkType]}
        schema={[
          { name: 'name', header: columnLabel || HEADER_TITLE[linkType] },
          { name: 'typeHumanReadable', header: 'type' },
        ]}
        tableWrapperProps={{
          height: 'min-content',
        }}
        tableProps={{
          hoverColor: getColor('tailwind.blue.10'),
          headerColor:
            operation === 'removed' ? getColor('tailwind.red.400') : undefined,
          cellOverflowVisible: true,
          padding: '1rem 0',
        }}
      />
    </ConditionalComponent>
  )
}

export { ResourceLinksTable }
