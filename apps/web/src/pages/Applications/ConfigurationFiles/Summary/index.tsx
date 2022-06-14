import React, { useEffect, useState, Fragment, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Cell, Column } from 'react-table'
import moment from 'moment'
import usePagination from 'src/hooks/usePagination'

import DeleteDialog from 'src/app/components/core/DeleteDialog'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

import useConfigFilesSWRHook, {
  UseConfigFilesReturn,
} from 'src/services/hooks/configFiles'
import useLocation from 'src/hooks/useLocation'

import { ActionsContainer } from './styled'
import { useNotificationWithEffect } from 'src/hooks/notification'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')
const DELETE_CONFIG_FILE_SUCCESS =
  'File removed. A new deployment is required for your changes to take effect.'
interface DeleteConfigFile {
  id: number
  name: string
  created_at: string
  updated_at: string
}

interface ConfigFilesData extends SdkModels.Variable {
  actions?: any
}

interface ConfigFilesProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const ConfigurationFiles = ({
  projectId,
  environmentId,
  applicationId,
}: ConfigFilesProps) => {
  const [tableData, setTableData] = useState<ConfigFilesData[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] =
    useState<DeleteConfigFile | null>(null)
  const [notification, setNotification] = useState<string | null>(null)
  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: applicationConfigFiles,
    loading,
    mutate,
    remove,
  } = useBreadcrumbState<UseConfigFilesReturn>(
    useConfigFilesSWRHook(applicationId, currentPage)
  )

  const handleDeleteDialog = (configFilesData: Record<string, any>): void => {
    const deleteItem = {
      id: configFilesData.id,
      name: configFilesData.key,
      created_at: configFilesData.created_at,
      updated_at: configFilesData.updated_at,
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem)
  }

  const handleDeleteConfigFile = async (): Promise<void> => {
    if (deleteItemData) {
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)

      mutate(async (data) => {
        await remove(deleteItemData.id)
        setNotification(DELETE_CONFIG_FILE_SUCCESS)
        return data
      })
    }
  }

  const mountConfigFilesData = (configFiles: SdkModels.Variable[]) => {
    if (projectId && applicationId) {
      const ConfigFilesData: ConfigFilesData[] = configFiles.map((file) => ({
        ...file,
        projectId: Number(projectId),
        applicationId: Number(applicationId),
      }))

      setTableData(ConfigFilesData)
    }
  }

  useEffect(() => {
    applicationConfigFiles && mountConfigFilesData(applicationConfigFiles?.data)
  }, [applicationConfigFiles?.data])

  useEffect(() => {
    if (applicationConfigFiles?.pageCount) {
      setPageCount(applicationConfigFiles?.pageCount)
    }
  }, [applicationConfigFiles?.pageCount])

  const columns = useMemo<Column<ConfigFilesData>[]>(
    () => [
      {
        accessor: 'key',
        Header: 'File',
        Cell: (data: Cell<ConfigFilesData>) => {
          return (
            <CopyToClipboard index={`file${data.row.index}`}>
              {data.row.original.key}
            </CopyToClipboard>
          )
        },
      },
      {
        accessor: 'created_at',
        Header: 'Created at',
        Cell: (data: Cell<ConfigFilesData>) => {
          const { created_at } = data.row.original
          if (created_at) {
            const formatedDate = moment(created_at).format(
              'DD MMM YYYY, HH:mm a'
            )
            return (
              <Tooltip title={formatedDate} enableOnlyWithEllipsisPoints>
                {formatedDate}
              </Tooltip>
            )
          }
          return '—'
        },
      },
      {
        accessor: 'actions',
        Header: '',
        Cell: (data: Cell<ConfigFilesData>) => {
          let titleEditButton = data.row.original.hidden
            ? 'This file is hidden, to modify this file values you need to delete and recreate it'
            : undefined
          return (
            <ActionsContainer key={data.row.id}>
              <Button
                type="button"
                typeSize="medium"
                color={getColor('gray50')}
                icon="edit"
                buttonType={ButtonType.OutlinedAuxiliary}
                onClick={() => {
                  navigate(
                    `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/files/${data.row.original.id}/edit/`
                  )
                }}
                title={titleEditButton}
                disabled={data.row.original.hidden}
              >
                EDIT
              </Button>
              <Button
                type="button"
                typeSize="medium"
                color={getColor('gray50')}
                icon="delete"
                buttonType={ButtonType.OutlinedAuxiliary}
                onClick={() => {
                  handleDeleteDialog(data.row.original)
                }}
              >
                REMOVE
              </Button>
            </ActionsContainer>
          )
        },
      },
    ],
    [applicationConfigFiles?.data]
  )

  return (
    <Fragment>
      <DeleteDialog
        label="You are about to delete this file"
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteConfigFile}
        item={deleteItemData}
      />
      <TableWrapper
        isLoading={!applicationConfigFiles?.data && loading}
        loadingTableCells={loadingTableCells.application_config_files}
        isEmpty={!applicationConfigFiles?.data?.length}
        emptyData={{
          image: EMPTY_APPLICATIONS,
        }}
        paginationData={{
          pageCount: applicationConfigFiles?.pageCount || 0,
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

export default ConfigurationFiles
