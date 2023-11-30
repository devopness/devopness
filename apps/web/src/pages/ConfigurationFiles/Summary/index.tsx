import React, { useState, Fragment, useMemo } from 'react'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { ConfigFilesPageBaseParams } from '../types'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { ResourceTypeInAppToResourceTypeInApiMapper } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import { useNotificationWithEffect } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useConfigFiles } from 'src/services/hooks/configFiles'
import type { ConfigFilesData } from 'src/services/hooks/configFiles/configFilesList'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type ConfigFilesSummaryParams = ConfigFilesPageBaseParams

function ConfigurationFilesSummary() {
  const { resourceType, resourceId, projectId, environmentId } =
    useParams<ConfigFilesSummaryParams>()

  const resourceTypeAPI =
    ResourceTypeInAppToResourceTypeInApiMapper[resourceType]

  const [
    notification,
    setNotification,
  ] = useState<string | null>(null)

  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )
  const { navigate } = useLocation()
  const { pagination, currentPage } = usePagination()
  const { data, isLoading, pageCount } = useConfigFiles({
    resourceType: resourceTypeAPI,
    resourceId: int(resourceId),
    currentPage,
  })
  const configFileFiltered: ConfigFilesData[] = useMemo(() => {
    if (!isDefined(data)) return []

    // TODO: Remove this filter when the Devopness API implements the `GET /files` endpoint (https://devopness.atlassian.net/browse/DVN-12348)
    // also, change hook useConfigFiles to use the new endpoint
    return data.filter(
      (configFile) => configFile.type === SdkModels.VariableType.File
    )
  }, [
    data,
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
                  `/projects/${projectId}/environments/${environmentId}/${resourceType}/${resourceId}/files/${data.row.original.id}/`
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
      configFileFiltered,
    ]
  )

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.config_files}
      isEmpty={configFileFiltered?.length === 0}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
      paginationData={{
        pageCount: pageCount || 0,
        paginationProps: pagination,
      }}
    >
      <Table
        columns={columns}
        data={configFileFiltered}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default ConfigurationFilesSummary
