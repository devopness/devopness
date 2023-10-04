import React, { useEffect, useState, Fragment, useMemo, useRef } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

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
import useConfigFilesByApplication from 'src/services/hooks/configFilesByApplication'
import useConfigFilesByService from 'src/services/hooks/configFilesByService'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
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

function ConfigurationFiles({
  projectId,
  environmentId,
  applicationId,
  serviceId,
}: ConfigFilesProps) {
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
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const isFirstRender = useRef(true)

  const {
    data: configFilesbyApplication,
    isLoading: isLoadingConfigFilesByApplication,
    pageCount: applicationsPageCount,
  } = useBreadcrumbState(
    useConfigFilesByApplication(int(applicationId), currentPage)
  )
  const {
    data: configFilesbyService,
    isLoading: isLoadingConfigFilesByService,
    pageCount: servicesPageCount,
  } = useBreadcrumbState(useConfigFilesByService(int(serviceId), currentPage))

  const mountConfigFilesData = (configFiles: SdkModels.Variable[]) => {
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
    configFilesbyApplication && mountConfigFilesData(configFilesbyApplication)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFilesbyApplication,
  ])

  useEffect(() => {
    if (applicationsPageCount) {
      setPageCount(applicationsPageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    applicationsPageCount,
  ])

  useEffect(() => {
    configFilesbyService && mountConfigFilesData(configFilesbyService)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFilesbyService,
  ])

  useEffect(() => {
    if (servicesPageCount) {
      setPageCount(servicesPageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    servicesPageCount,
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
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (resource !== 'services' && resource !== 'applications') {
      setError(`Resource does not support configuration files.`)
    } else {
      setError(null)
    }
  }, [
    resource,
  ])

  const columns = useMemo<Column<ConfigFilesData>[]>(
    () => [
      {
        accessor: 'key',
        Header: 'File',
        Cell: (data) => (
          <CopyToClipboard index={`file${data.row.index}`}>
            {data.row.original.key}
          </CopyToClipboard>
        ),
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
                  `/projects/${projectId}/environments/${environmentId}/${resource}/${resourceId}/files/${data.row.original.id}/`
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
      configFilesbyApplication,
      configFilesbyService,
    ]
  )

  return (
    <Fragment>
      {error ? (
        <Container>
          <Alert
            alertDescription={error}
            type="error"
          />
        </Container>
      ) : (
        <TableWrapper
          isLoading={
            isLoadingConfigFilesByApplication && isLoadingConfigFilesByService
          }
          loadingTableCells={loadingTableCells.config_files}
          isEmpty={
            !configFilesbyApplication?.length && !configFilesbyService?.length
          }
          emptyData={{
            image: EMPTY_APPLICATIONS,
          }}
          paginationData={{
            pageCount: applicationsPageCount || servicesPageCount || 0,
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
