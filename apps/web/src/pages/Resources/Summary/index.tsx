import React, { useCallback, useEffect } from 'react'
import { Column } from 'react-table'

import { Grid } from '@material-ui/core'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Container, Text } from 'src/components/Forms'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import { CellProps } from 'src/components/Table/Loading'
import { PipelineResourceTypes } from 'src/constants/pipelinesResourceTypes'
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
import useApplication from 'src/services/hooks/application'
import useCronJob from 'src/services/hooks/cronJob'
import useDaemon from 'src/services/hooks/daemon'
import useNetworkRule from 'src/services/hooks/networkRule'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import useServer from 'src/services/hooks/server'
import useService from 'src/services/hooks/service'
import useSshKey from 'src/services/hooks/sshKey'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import int from 'src/utils/int'

interface ResourcesSummaryProps {
  projectId: string
  environmentId: string
  resourceId: number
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

enum ResourceTypes {
  applications = 'applications',
  cronjobs = 'cronjobs',
  daemons = 'daemons',
  'network-rules' = 'network-rules',
  services = 'services',
  'ssh-keys' = 'ssh-keys',
  servers = 'servers',
  'ssl-certificates' = 'ssl-certificates',
}

const useResource = (
  resourceType: keyof typeof ResourceTypes,
  resourceId?: number
) => {
  const checkResourceId = (
    resourceName: string,
    expectedResource: string,
    resourceId?: number
  ) => {
    return resourceName === expectedResource ? resourceId : undefined
  }

  const applicationHook = useApplication(
    checkResourceId(resourceType, ResourceTypes.applications, resourceId)
  )
  const cronjobHook = useCronJob(
    checkResourceId(resourceType, ResourceTypes.cronjobs, resourceId)
  )
  const daemonsHook = useDaemon(
    checkResourceId(resourceType, ResourceTypes.daemons, resourceId)
  )
  const networkRulesHook = useNetworkRule(
    checkResourceId(resourceType, ResourceTypes['network-rules'], resourceId)
  )
  const servicesHook = useService(
    checkResourceId(resourceType, ResourceTypes.services, resourceId)
  )
  const sshKeysHook = useSshKey(
    checkResourceId(resourceType, ResourceTypes['ssh-keys'], resourceId)
  )
  const serversHook = useServer(
    checkResourceId(resourceType, ResourceTypes['servers'], resourceId)
  )
  const sslCertificatesHook = useSslCertificate(
    checkResourceId(resourceType, ResourceTypes['ssl-certificates'], resourceId)
  )

  return {
    [ResourceTypes.applications]: applicationHook,
    [ResourceTypes.cronjobs]: cronjobHook,
    [ResourceTypes.daemons]: daemonsHook,
    [ResourceTypes['network-rules']]: networkRulesHook,
    [ResourceTypes.services]: servicesHook,
    [ResourceTypes['ssh-keys']]: sshKeysHook,
    [ResourceTypes['servers']]: serversHook,
    [ResourceTypes['ssl-certificates']]: sslCertificatesHook,
  }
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
  label?: string
  loadingLabel?: CellProps[]
  resourceType?: keyof PipelineResourceTypes | null
  resourceId?: number | null
}

export function ResourceLinksTable({
  linkType,
  label: columnLabel,
  loadingLabel,
  resourceType,
  resourceId,
  formatResourceUrl,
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
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const { pageCount, data, isLoading } = useResourceLinksByLinkType({
    resourceType: resourceType ?? null,
    resourceId: int(resourceId) ?? null,
    linkType,
    page: currentPage,
  })
  useEffect(() => {
    if (pageCount) {
      setPageCount(pageCount)
    }
  }, [setPageCount, pageCount])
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
        <Grid>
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
        </Grid>
      ),
    },
  ]

  return (
    <TableWrapper
      isLoading={isLoading}
      isEmpty={!isLoading && !tableData.length}
      loadingTableCells={loadingLabel || loadingSkeleton[linkType]}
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
  const resources = useResource(resourceType, int(resourceId))
  const { data: resourceData } = useBreadcrumbState(resources[resourceType])
  const formatResourceUrlCallback = useCallback(
    (args: Omit<formatResourceUrlProps, 'projectId' | 'environmentId'>) =>
      formatResourceUrl({ projectId, environmentId, ...args }),
    [projectId, environmentId]
  )

  return (
    <Container>
      <Text
        title="Linked resources"
        subTitle={`List of resources linked to ${resourceTypeHumanReadable[resourceType]}: ${resourceData?.name}. This list includes resources that this ${resourceTypeHumanReadable[resourceType]} depends on and also resources that depend on this ${resourceTypeHumanReadable[resourceType]}.`}
      />
      <ResourceLinksTable
        linkType="parent"
        resourceId={resourceId}
        resourceType={resourceType}
        formatResourceUrl={formatResourceUrlCallback}
      />
      <ResourceLinksTable
        linkType="child"
        resourceId={resourceId}
        resourceType={resourceType}
        formatResourceUrl={formatResourceUrlCallback}
      />
    </Container>
  )
}

export default ResourcesSummary
