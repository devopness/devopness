import React, { useCallback, useEffect } from 'react'
import type { Column } from 'react-table'

import path from 'path'

import { ActionsContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Container, Text, Loading } from 'src/components/Forms'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import type { CellProps } from 'src/components/Table/Loading'
import type { PipelineResourceTypes } from 'src/constants/pipelinesResourceTypes'
import {
  resourceTypeHumanReadable,
  resourceTypeToIconColorMapper,
  resourceTypeToIconMapper,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import type { UseResourceLinksByLinkTypeDataProps } from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'

interface ResourcesSummaryProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: keyof PipelineResourceTypes
}

type ResourceTypeFromAPI =
  | 'application'
  | 'cronjob'
  | 'daemon'
  | 'network-rule'
  | 'ssh-key'
  | 'server'
  | 'service'
  | 'ssl-certificate'

interface RowData {
  id: number
  icon: IconType
  name: string
  type: ResourceTypeFromAPI
  typeHumanReadable: string
  actions?: React.ReactNode
}

interface formatResourceUrlProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: ResourceTypeFromAPI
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
}

export function ResourceLinksTable({
  linkType,
  label: columnLabel,
  loadingTableSkeleton,
  resourceType,
  resourceId,
  formatResourceUrl,
  pathname,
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
  const tableData =
    data?.map((resource) => ({
      id: resource.linked_resource_data.id,
      icon: resourceTypeToIconMapper[
        resource.resource_type as keyof typeof resourceTypeToIconMapper
      ],
      name: resource.linked_resource_data.name,
      typeHumanReadable: resource.resource_type_human_readable,
      type: resource.resource_type as ResourceTypeFromAPI,
    })) ?? []
  const tableColumns: Column<RowData>[] = [
    {
      accessor: 'name',
      Header: columnLabel || headerTitle[linkType],
      Cell: ({ row }) => {
        return (
          <CellWrapper
            icon={row.original.icon}
            value={row.original.name}
            iconBackgroundColor={getColor(
              resourceTypeToIconColorMapper[row.original.type]
            )}
          />
        )
      },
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
          <Button
            onClick={() =>
              navigate(
                path.join(
                  pathname ?? location.pathname,
                  `servers/${row.original.id}/unlink`
                )
              )
            }
            typeSize="medium"
            disabled={row.original.type !== 'server'}
          >
            Unlink
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  return (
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
        headerMaxWidth="75px"
        cellMaxWidth="30px"
        cellOverflowVisible
      />
    </TableWrapper>
  )
}

const ResourcesSummary = ({
  projectId,
  environmentId,
  resourceType,
  resourceId,
}: ResourcesSummaryProps) => {
  const resources = useResource({ resourceType, resourceId: int(resourceId) })
  const { data: resourceData, isLoading } = useBreadcrumbState(
    resources[resourceType]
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
          resourceTypeHumanReadable[resourceType]
        }: ${
          resourceData?.name ?? resourceTypeHumanReadable[resourceType]
        }. This list includes resources that this ${
          resourceTypeHumanReadable[resourceType]
        } depends on and also resources that depend on this ${
          resourceTypeHumanReadable[resourceType]
        }.`}
      />
      <ResourceLinksTable
        linkType="parent"
        resourceId={int(resourceId)}
        resourceType={resourceType}
        formatResourceUrl={formatResourceUrlCallback}
      />
      <ResourceLinksTable
        linkType="child"
        resourceId={int(resourceId)}
        resourceType={resourceType}
        formatResourceUrl={formatResourceUrlCallback}
      />
    </Container>
  )
}

export default ResourcesSummary
