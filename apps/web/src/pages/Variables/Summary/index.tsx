import React, { useEffect, useState, Fragment, useMemo } from 'react'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { Redirect, useNavigate, useParams } from '@reach/router'
import path from 'path'

import type { VariablePageBaseParams } from '../types'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import { Alert } from 'src/components/Forms'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { ResourceTypeInAppToResourceTypeInApiMapper } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotificationWithEffect } from 'src/hooks/notification'
import usePagination from 'src/hooks/usePagination'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { SUPPORTED_RESOURCE_TYPES } from 'src/pages/Variables/utils'
import { useVariables } from 'src/services/hooks/variables'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface VariablesRowData extends SdkModels.Variable {
  actions?: any
}

type VariablesSummaryParams = VariablePageBaseParams

function VariablesSummary() {
  const navigate = useNavigate()
  const {
    environmentId,
    resourceType,
    resourceId,
    projectId: projectIdProp,
  } = useParams<VariablesSummaryParams>()

  const resourceDetailsPath = path.join(location.pathname, '..')
  const resourceTypeAPI =
    ResourceTypeInAppToResourceTypeInApiMapper[resourceType]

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
  const {
    data,
    pageCount,
    isLoading: isLoadingVariableList,
  } = useBreadcrumbState(
    useVariables({
      resourceType: resourceTypeAPI,
      resourceId: int(resourceId),
      currentPage,
    })
  )

  const variablesDataFiltered = useMemo(() => {
    if (!isDefined(data)) return []

    // TODO: Remove this filter when the Devopness API only returns variables in `GET /variables` (https://devopness.atlassian.net/browse/DVN-12353)
    return data.filter(
      (variable) => variable.type === SdkModels.VariableType.Variable
    )
  }, [
    data,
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
    if (!isDefined(variablesDataFiltered)) return

    formatTableData(variablesDataFiltered)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variablesDataFiltered,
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
          return (
            <Tooltip
              title={target}
              enableOnlyWithEllipsisPoints
            >
              {target}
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
            const formattedDate = formatDateTime(created_at)
            return (
              <Tooltip
                title={formattedDate}
                enableOnlyWithEllipsisPoints
              >
                {formattedDate}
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
                    resourceType,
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
      variablesDataFiltered,
    ]
  )

  if (!SUPPORTED_RESOURCE_TYPES.includes(resourceTypeAPI)) {
    return (
      <Alert
        alertDescription="Resource does not support variables"
        type="error"
      />
    )
  }

  if (
    !isLoadingUserPermissions &&
    !isUserAllowedTo(`${resourceTypeAPI}:read`)
  ) {
    return (
      <Redirect
        noThrow
        replace
        to={resourceDetailsPath}
      />
    )
  }

  const isLoading = isLoadingVariableList || isLoadingUserPermissions

  return (
    <Fragment>
      <TableWrapper
        isLoading={isLoading}
        loadingTableCells={loadingTableCells.variables}
        isEmpty={!variablesDataFiltered?.length}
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
