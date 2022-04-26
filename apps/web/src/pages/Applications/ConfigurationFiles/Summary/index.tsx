import React, { useEffect, useState, Fragment } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Cell, Column } from 'react-table'
import moment from 'moment'
import { applications } from '../../../../services/devopness'

import DeleteDialog from 'src/app/components/core/DeleteDialog'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { useConfigFiles } from 'src/redux/configuration-files'

import usePagination from 'src/hooks/usePagination'
import useLocation from 'src/hooks/useLocation'

import { ActionsContainer } from './styled'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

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
  const { navigate } = useLocation()
  const { configFiles, deleteConfigFile } = useConfigFiles()

  const paginationProps = usePagination(configFiles.pageCount)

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

  const handleDeleteConfigFile = (): void => {
    if (deleteItemData) {
      deleteConfigFile(deleteItemData.id)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const mountConfigFilesData = (configFiles: SdkModels.Variable[]) => {
    if (projectId && applicationId) {
      const ConfigFilesData: ConfigFilesData[] = configFiles
        .filter((file) => file.type === SdkModels.VariableType.File)
        .map((file) => ({
          ...file,
          projectId: Number(projectId),
          applicationId: Number(applicationId),
        }))

      setTableData(ConfigFilesData)
    }
  }

  useEffect(() => {
    if (Array.isArray(configFiles.data)) {
      mountConfigFilesData(configFiles.data)
    }
  }, [configFiles.data])

  const columns: Column<ConfigFilesData>[] = [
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
          const formatedDate = moment(created_at).format('DD MMM YYYY, HH:mm a')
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
  ]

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
        isLoading={configFiles.loading}
        loadingTableCells={loadingTableCells.application_config_files}
        isEmpty={!tableData?.length}
        emptyData={{
          image: EMPTY_APPLICATIONS,
        }}
        paginationData={{
          pageCount: configFiles.pageCount || 0,
          paginationProps,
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
