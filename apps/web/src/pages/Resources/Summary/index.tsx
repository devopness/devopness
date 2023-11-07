import React, { useCallback, useEffect } from 'react'
import type { Column } from 'react-table'

import path from 'path'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Container, Text, Loading } from 'src/components/Forms'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import type { CellProps } from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeHumanReadable,
  resourceTypeToIconColorMapper,
  resourceTypeToIconMapper,
} from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import type { UseResourceLinksByLinkTypeDataProps } from 'src/services/hooks/resourceLinksByLinkType'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { getResourceName } from 'src/utils/resourceType'

interface ResourcesSummaryProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: ResourceTypePlural
  subResourceType?: ResourceTypePlural
  subResourceId?: string
}

interface RowData {
  id: number
  icon: IconType
  name: string
  type: ResourceType
  typeHumanReadable: string
  actions?: React.ReactNode
  canBeUnlinked: boolean
}

interface formatResourceUrlProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: ResourceType
}

function formatResourceUrl({
  projectId,
  environmentId,
  resourceType,
  resourceId,
}: formatResourceUrlProps) {
  const baseUrl = `/projects/${projectId}/environments/${environmentId}`
  // NOTE: manual plural of resourceType to match route
  const redirectToUrl = `${baseUrl}/${resourceType}s/${resourceId}`
  return redirectToUrl
}

type ResourceLinksTableProps = {
  linkType: 'parent' | 'child'
  formatResourceUrl: (
    args: Omit<formatResourceUrlProps, 'projectId' | 'environmentId'>
  ) => string
  pathname?: string
  label?: string
  loadingTableSkeleton?: CellProps[]
  resourceType: UseResourceLinksByLinkTypeDataProps['resourceType']
  resourceId: UseResourceLinksByLinkTypeDataProps['resourceId']
  operation?: 'unlinked' | 'removed'
  shouldRenderWithEmptyData?: boolean
  // TODO: fix this, because is just a workaround to know if the table has data
  // the better practice is the 'ResourceLinksTable' receive your data on props
  // like a 'Dependency Injection'
  onHasData?: (hasData: boolean) => void
}

type LinkedResourceTable = {
  label: string
  operation: 'removed' | 'unlinked'
  shouldRenderWithEmptyData: boolean
  baseUrl: string
}

function ResourceLinksTable({
  linkType,
  label: columnLabel,
  loadingTableSkeleton,
  resourceType,
  resourceId,
  formatResourceUrl,
  pathname,
  operation = 'unlinked',
  shouldRenderWithEmptyData = true,
  onHasData,
}: ResourceLinksTableProps) {
  const headerTitle = {
    parent: 'DEPENDS ON',
    child: 'DEPENDENCIES',
  } as const
  const loadingSkeleton = {
    parent: loadingTableCells.parent_resource_links,
    child: loadingTableCells.children_resource_links,
  } as const
  const emptyDataMessage = {
    parent: 'This resource does not have any linked resource it depends on',
    child: 'This resource does not have any linked resource dependencies',
  } as const
  const { navigate, location } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const { pageCount, data, isLoading } = useResourceLinksByLinkType({
    resourceType,
    resourceId,
    linkType,
    page: currentPage,
  })
  useEffect(() => {
    if (pageCount) {
      setPageCount(pageCount)
    }
  }, [
    setPageCount,
    pageCount,
  ])
  const isRemovedOperation = operation === 'removed'
  const isUnlinkedOperation = operation === 'unlinked'
  const tableData = data
    .map((resource) => ({
      id: resource.linked_resource_data.id,
      icon: resourceTypeToIconMapper[
        resource.resource_type as keyof typeof resourceTypeToIconMapper
      ],
      name: resource.linked_resource_data.name,
      typeHumanReadable: resource.resource_type_human_readable,
      type: resource.resource_type as ResourceType,
      canBeUnlinked: resource.can_be_unlinked,
    }))
    // If operation is unlinked, filter only the resources that can be unlinked
    // If operation is removed, filter only the resources that can not be unlinked
    .filter(({ canBeUnlinked }) =>
      isUnlinkedOperation ? canBeUnlinked === true : canBeUnlinked === false
    )

  const tableColumns: Column<RowData>[] = [
    {
      accessor: 'name',
      Header: columnLabel || headerTitle[linkType],
      Cell: ({ row }) => (
        <CellWrapper
          icon={row.original.icon}
          value={row.original.name}
          iconBackgroundColor={getColor(
            resourceTypeToIconColorMapper[row.original.type]
          )}
        />
      ),
    },
    {
      accessor: 'typeHumanReadable',
      Header: 'TYPE',
      Cell: (data) => <CellWrapper value={data.value} />,
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: ({ row }) => (
        <ActionsContainer key={`${row.original.id}/details`}>
          <Button
            buttonType={ButtonType.OutlinedSecondary}
            type="button"
            onClick={() =>
              navigate(
                formatResourceUrl({
                  resourceType: row.original.type,
                  resourceId: String(row.original.id),
                })
              )
            }
            typeSize="medium"
          >
            Details
          </Button>

          <ConditionalComponent condition={isUnlinkedOperation}>
            <Tooltip
              title="This link can not be undone"
              disableHover={row.original.canBeUnlinked}
              disableFocusListener={row.original.canBeUnlinked}
              disableTouchListener={row.original.canBeUnlinked}
              disableHoverListener={row.original.canBeUnlinked}
            >
              <Button
                type="button"
                onClick={() =>
                  navigate(
                    path.join(
                      pathname ?? location.pathname,
                      `${row.original.type}s`,
                      String(row.original.id),
                      'unlink'
                    )
                  )
                }
                typeSize="medium"
                disabled={!row.original.canBeUnlinked}
              >
                Unlink
              </Button>
            </Tooltip>
          </ConditionalComponent>
        </ActionsContainer>
      ),
    },
  ]
  const isEmptyData = !tableData.length

  useEffect(() => {
    if (onHasData) {
      onHasData(!isEmptyData)
    }
  }, [
    onHasData,
    isEmptyData,
  ])

  return (
    <ConditionalComponent
      condition={
        isEmptyData ? shouldRenderWithEmptyData : Boolean(tableData.length)
      }
    >
      <TableWrapper
        isLoading={isLoading}
        isEmpty={!isLoading && !tableData.length}
        loadingTableCells={loadingTableSkeleton || loadingSkeleton[linkType]}
        paginationData={{
          pageCount: pageCount || 0,
          paginationProps: pagination,
        }}
        emptyData={{
          message: emptyDataMessage[linkType],
        }}
        height="min-content"
      >
        <Table<RowData>
          columns={tableColumns}
          data={tableData}
          hoverColor={getColor('background')}
          headerColor={
            isRemovedOperation ? getColor('tailwind.red.400') : undefined
          }
          headerMaxWidth="75px"
          cellMaxWidth="30px"
          cellOverflowVisible
        />
      </TableWrapper>
    </ConditionalComponent>
  )
}

function ResourcesSummary({
  projectId,
  environmentId,
  resourceType,
  resourceId,
  subResourceType,
  subResourceId,
}: ResourcesSummaryProps) {
  const currentResourceType = subResourceType || resourceType
  const currentResourceId = subResourceId || resourceId
  const resources = useResource({
    resourceType: currentResourceType,
    resourceId: int(currentResourceId),
  })
  const { data: resourceData, isLoading } = useBreadcrumbState(
    resources[currentResourceType]
  )
  const formatResourceUrlCallback = useCallback(
    (args: Omit<formatResourceUrlProps, 'projectId' | 'environmentId'>) =>
      formatResourceUrl({ projectId, environmentId, ...args }),
    [
      projectId,
      environmentId,
    ]
  )

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  return (
    <Container>
      <Text
        title="Linked resources"
        subTitle={`List of resources linked to ${
          resourceTypeHumanReadable[currentResourceType]
        }: ${
          getResourceName(resourceData) ??
          resourceTypeHumanReadable[currentResourceType]
        }. This list includes resources that this ${
          resourceTypeHumanReadable[currentResourceType]
        } depends on and also resources that depend on this ${
          resourceTypeHumanReadable[currentResourceType]
        }.`}
      />
      <ResourceLinksTable
        linkType="parent"
        resourceId={int(currentResourceId)}
        resourceType={currentResourceType}
        formatResourceUrl={formatResourceUrlCallback}
      />
      <ResourceLinksTable
        linkType="child"
        resourceId={int(currentResourceId)}
        resourceType={currentResourceType}
        formatResourceUrl={formatResourceUrlCallback}
      />
    </Container>
  )
}

export { ResourceLinksTable }
export type { LinkedResourceTable }
export default ResourcesSummary
