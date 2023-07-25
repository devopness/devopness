import React, { useEffect, useState, Fragment, useMemo } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import { ActionsContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import { Alert, Container } from 'src/components/Forms'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotificationWithEffect } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import type { UseConfigFilesReturn } from 'src/services/hooks/configFilesByApplication'
import useConfigFilesByApplication from 'src/services/hooks/configFilesByApplication'
import useConfigFilesByService from 'src/services/hooks/configFilesByService'
import { formatDateTime } from 'src/utils/timeFormatters'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface ConfigFilesData extends SdkModels.Variable {
  actions?: any
}

interface ConfigFilesProps {
  projectId: string
  environmentId: string
  applicationId: string
  serviceId: string
}

const ConfigurationFiles = ({
  projectId,
  environmentId,
  applicationId,
  serviceId,
}: ConfigFilesProps) => {
  const [
    tableData,
    setTableData,
  ] = useState<ConfigFilesData[]>([])
  const [
    notification,
    setNotification,
  ] = useState<string | null>(null)
  const [
    error,
    setError,
  ] = useState<string | null>(null)
  const [
    resourceId,
    setResourceId,
  ] = useState<string>('')
  const [
    resource,
    setResource,
  ] = useState<string>('')
  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )
  const { navigate, location } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: configFilesbyApplication,
    isLoading: isLoadingConfigFilesByApplication,
  } = useBreadcrumbState<UseConfigFilesReturn>(
    useConfigFilesByApplication(applicationId ?? undefined, currentPage)
  )
  const {
    data: configFilesbyService,
    isLoading: isLoadingConfigFilesByService,
  } = useBreadcrumbState<UseConfigFilesReturn>(
    useConfigFilesByService(serviceId ?? undefined, currentPage)
  )

  const mountConfigFilesData = (configFiles: SdkModels.Variable[]) => {
    const resourceId = applicationId ?? serviceId
    if (projectId && resourceId) {
      const ConfigFilesData: ConfigFilesData[] = configFiles.map((file) => ({
        ...file,
        projectId: Number(projectId),
        applicationId: Number(resourceId),
      }))

      setTableData(ConfigFilesData)
    }
  }

  useEffect(() => {
    configFilesbyApplication?.data &&
      mountConfigFilesData(configFilesbyApplication.data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFilesbyApplication?.data,
  ])

  useEffect(() => {
    if (configFilesbyApplication?.pageCount) {
      setPageCount(configFilesbyApplication?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFilesbyApplication?.pageCount,
  ])

  useEffect(() => {
    configFilesbyService?.data &&
      mountConfigFilesData(configFilesbyService.data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFilesbyService?.data,
  ])

  useEffect(() => {
    if (configFilesbyService?.pageCount) {
      setPageCount(configFilesbyService?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFilesbyApplication?.pageCount,
  ])

  useEffect(() => {
    if (applicationId) {
      setResourceId(applicationId)
      setResource('applications')
    }
    if (serviceId) {
      setResourceId(serviceId)
      setResource('services')
    }
  }, [
    applicationId,
    serviceId,
  ])

  useEffect(() => {
    const isValidRoute =
      location.pathname.includes('applications') ||
      location.pathname.includes('services')

    if (!isValidRoute) {
      setError(`Resource does not support configuration files.`)
    } else {
      setError(null)
    }
  }, [
    location,
  ])

  const columns = useMemo<Column<ConfigFilesData>[]>(
    () => [
      {
        accessor: 'key',
        Header: 'Key',
        Cell: (data) => {
          return (
            <CopyToClipboard index={`file${data.row.index}`}>
              {data.row.original.key}
            </CopyToClipboard>
          )
        },
      },
      {
        accessor: 'target',
        Header: 'Target',
        Cell: (data) => {
          const { target } = data.row.original
          return (
            <Tooltip title={target} enableOnlyWithEllipsisPoints>
              {target}
            </Tooltip>
          )
        },
      },
      {
        accessor: 'value',
        Header: 'Value',
        Cell: (data) => {
          const { value } = data.row.original
          return (
            <Tooltip title={value} enableOnlyWithEllipsisPoints>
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
              <Tooltip title={formatedDate} enableOnlyWithEllipsisPoints>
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
        Cell: (data) => {
          return (
            <ActionsContainer key={data.row.id}>
              <Button
                type="button"
                typeSize="medium"
                buttonType={ButtonType.OutlinedSecondary}
                onClick={() => {
                  navigate(
                    `/projects/${projectId}/environments/${environmentId}/${resource}/${resourceId}/variables/${data.row.original.id}/`
                  )
                }}
              >
                DETAILS
              </Button>
            </ActionsContainer>
          )
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      configFilesbyApplication?.data,
      configFilesbyService?.data,
    ]
  )

  return (
    <Fragment>
      {error ? (
        <Container>
          <Alert alertDescription={error} type="error" />
        </Container>
      ) : (
        <TableWrapper
          isLoading={
            isLoadingConfigFilesByApplication && isLoadingConfigFilesByService
          }
          loadingTableCells={loadingTableCells.application_config_files}
          isEmpty={
            !configFilesbyApplication?.data?.length &&
            !configFilesbyService?.data?.length
          }
          emptyData={{
            image: EMPTY_APPLICATIONS,
          }}
          paginationData={{
            pageCount:
              configFilesbyApplication?.pageCount ||
              configFilesbyService?.pageCount ||
              0,
            paginationProps: pagination,
          }}
        >
          <Table
            columns={columns}
            data={tableData}
            hoverColor={getColor('lightApplications')}
          />
        </TableWrapper>
      )}
    </Fragment>
  )
}

export default ConfigurationFiles
