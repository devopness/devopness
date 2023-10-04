import React, { useEffect, useState, Fragment, useMemo } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import { Redirect } from '@reach/router'
import path from 'path'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import { Alert } from 'src/components/Forms'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotificationWithEffect } from 'src/hooks/notification'
import { useConfigFiles as useVariables } from 'src/hooks/useConfigFiles'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import { useStaticResource } from 'src/hooks/useStaticResource'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import {
  getTargetOption,
  SUPPORTED_RESOURCE_TYPES,
} from 'src/pages/Variables/utils'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface VariablesRowData extends SdkModels.Variable {
  actions?: any
}

interface VariablesSummaryProps {
  projectId: string
  environmentId: string
  applicationId: string
  serviceId: string
  navigate: NavigateFn
}

function VariablesSummary({
  projectId: projectIdProp,
  environmentId,
  applicationId,
  serviceId,
  navigate,
}: VariablesSummaryProps) {
  const resourceDetailsPath = path.join(location.pathname, '..')
  const resourceType = isDefined(applicationId) ? 'application' : 'service'
  const resourceId = int(applicationId) ?? int(serviceId)

  const [
    tableData,
    setTableData,
  ] = useState<VariablesRowData[]>([])
  const [
    notification,
    setNotification,
  ] = useState<string | null>(null)

  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )

  const { pagination, currentPage, setPageCount } = usePagination()
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource(resourceType)
  const {
    data: variablesData,
    pageCount,
    isLoading: isLoadingVariableList,
  } = useBreadcrumbState(
    useVariables({
      resourceType,
      resourceId: resourceId,
      currentPage,
    })
  )
  const resources = useResource({
    resourceType: `${resourceType}s`,
    resourceId: resourceId,
  })
  const { data: resourceData, isLoading: isLoadingResource } =
    resources[`${resourceType}s`]

  const targetToHumanReadable = useMemo(() => {
    if (!isDefined(staticResource)) return []
    if (!isDefined(resourceData)) return []

    return (
      getTargetOption({
        staticData: staticResource,
        variableResourceType: resourceData.type ?? '',
        variableResourceVersion:
          'version' in resourceData
            ? resourceData.version ?? undefined
            : undefined,
      }) ?? []
    )
  }, [
    staticResource,
    resourceData,
  ])

  const formatTableData = (configFiles: SdkModels.Variable[]) => {
    const projectId = int(projectIdProp)
    if (!isDefined(projectId)) return
    if (!isDefined(resourceId)) return

    const formattedTableData: VariablesRowData[] = configFiles.map((file) => ({
      ...file,
      projectId: projectId,
      applicationId: resourceId,
    }))

    setTableData(formattedTableData)
  }

  useEffect(() => {
    if (!isDefined(variablesData)) return

    formatTableData(variablesData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variablesData,
  ])

  useEffect(() => {
    if (!isDefined(pageCount)) return

    setPageCount(pageCount)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pageCount,
  ])

  const columns = useMemo<Column<VariablesRowData>[]>(
    () => [
      {
        accessor: 'target',
        Header: 'Target',
        Cell: (data) => {
          const { target } = data.row.original
          const targetHumanReadable =
            targetToHumanReadable.find(({ name }) => name === target)
              ?.name_human_readable ?? target
          return (
            <Tooltip
              title={targetHumanReadable}
              enableOnlyWithEllipsisPoints
            >
              {targetHumanReadable}
            </Tooltip>
          )
        },
      },
      {
        accessor: 'key',
        Header: 'Key',
        Cell: (data) => (
          <CopyToClipboard index={`file${data.row.index}`}>
            {data.row.original.key}
          </CopyToClipboard>
        ),
      },
      {
        accessor: 'value',
        Header: 'Value',
        Cell: (data) => {
          const { value } = data.row.original
          return (
            <Tooltip
              title={value}
              enableOnlyWithEllipsisPoints
            >
              {value}
            </Tooltip>
          )
        },
      },
      {
        accessor: 'created_at',
        Header: 'Created at',
        Cell: (data) => {
          const { created_at } = data.row.original
          if (created_at) {
            const formatedDate = formatDateTime(created_at)
            return (
              <Tooltip
                title={formatedDate}
                enableOnlyWithEllipsisPoints
              >
                {formatedDate}
              </Tooltip>
            )
          }
          return <Fragment>—</Fragment>
        },
      },
      {
        accessor: 'actions',
        Header: '',
        Cell: (data) => (
          <ActionsContainer key={data.row.id}>
            <Button
              type="button"
              typeSize="medium"
              buttonType={ButtonType.OutlinedSecondary}
              onClick={() => {
                navigate(
                  path.join(
                    '/',
                    'projects',
                    projectIdProp,
                    'environments',
                    environmentId,
                    `${resourceType}s`,
                    String(resourceId),
                    'variables',
                    String(data.row.original.id)
                  )
                )
              }}
            >
              DETAILS
            </Button>
          </ActionsContainer>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      variablesData,
      targetToHumanReadable,
    ]
  )

  if (!isLoadingUserPermissions && !isUserAllowedTo(`${resourceType}:read`)) {
    return (
      <Redirect
        noThrow
        replace
        to={resourceDetailsPath}
      />
    )
  }

  if (!SUPPORTED_RESOURCE_TYPES.includes(resourceType)) {
    return (
      <Alert
        alertDescription="Resource does not support variables"
        type="error"
      />
    )
  }

  const isLoading =
    isLoadingVariableList ||
    isLoadingResource ||
    isLoadingUserPermissions ||
    isLoadingStaticData

  return (
    <Fragment>
      <TableWrapper
        isLoading={isLoading}
        loadingTableCells={loadingTableCells.variables}
        isEmpty={!variablesData?.length}
        emptyData={{
          image: EMPTY_APPLICATIONS,
        }}
        paginationData={{
          pageCount: pageCount ?? 0,
          paginationProps: pagination,
        }}
      >
        <Table
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightApplications')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export { VariablesSummary }
