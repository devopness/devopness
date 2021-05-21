import React, { useEffect, useState, Fragment } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Cell, Column } from 'react-table'
import moment from 'moment'

import DeleteDialog from 'src/app/components/core/DeleteDialog'
import Table from 'src/components/Table'
import LoadingTable from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Pagination, {
  TableGridWithPaginationComponent,
} from 'src/components/Pagination'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useVariables } from 'src/redux/variables'

import usePagination from 'src/hooks/usePagination'

import { ActionsContainer } from './styled'
import useLocation from 'src/hooks/useLocation'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface DeleteVariable {
  id: number
  name: string
  created_at: string
  updated_at: string
}

interface VariablesData extends SdkModels.Variable {
  actions?: any
}

interface VariablesProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const Variables = ({
  projectId,
  environmentId,
  applicationId,
}: VariablesProps) => {
  const [tableData, setTableData] = useState<VariablesData[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<DeleteVariable | null>(
    null
  )
  const { navigate } = useLocation()
  const { variables, deleteVariable } = useVariables()

  const paginationProps = usePagination(variables.pageCount)

  const handleDeleteDialog = (variableData: Record<string, any>): void => {
    const deleteItem = {
      id: variableData.id,
      name: variableData.key,
      created_at: variableData.created_at,
      updated_at: variableData.updated_at,
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem)
  }

  const handleDeleteVariable = (): void => {
    if (deleteItemData) {
      deleteVariable(deleteItemData.id)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const mountVariableData = (variables: SdkModels.Variable[]) => {
    if (projectId && applicationId) {
      const variablesData: VariablesData[] = variables.map((variable) => ({
        ...variable,
        projectId: Number(projectId),
        applicationId: Number(applicationId),
      }))

      setTableData(variablesData)
    }
  }

  useEffect(() => {
    if (Array.isArray(variables.data)) {
      mountVariableData(variables.data)
    }
  }, [variables.data])

  const columns: Column<VariablesData>[] = [
    {
      accessor: 'key',
      Header: 'Key',
      Cell: (data: Cell<VariablesData>) => {
        return (
          <CopyToClipboard index={`key${data.row.index}`}>
            {data.row.original.key}
          </CopyToClipboard>
        )
      },
    },
    {
      accessor: 'value',
      Header: 'Value',
      Cell: (data: Cell<VariablesData>) => {
        if (data.row.original.hidden) {
          return (
            <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
              {data.value}
            </Tooltip>
          )
        }
        return (
          <CopyToClipboard index={`value${data.row.index}`}>
            <Tooltip
              title={data.row.original.value}
              enableOnlyWithEllipsisPoints
            >
              {data.row.original.value}
            </Tooltip>
          </CopyToClipboard>
        )
      },
    },
    {
      accessor: 'created_at',
      Header: 'Create At',
      Cell: (data: Cell<VariablesData>) => {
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
      Cell: (data: Cell<VariablesData>) => {
        let titleEditButton = data.row.original.hidden
          ? 'This variable is hidden, to modify this variable values you need to delete and recreate it'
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
                  `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/variables/${data.row.original.id}/edit/`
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
        label="You are about to delete this variable"
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteVariable}
        item={deleteItemData}
      />
      {variables.loading && (
        <LoadingTable cells={loadingTableCells.application_variables} />
      )}
      {!variables.loading && variables.data && (
        <TableGridWithPaginationComponent>
          <Table<VariablesData>
            columns={columns}
            data={tableData}
            hoverColor={getColor('lightApplications')}
            skeletonImage={EMPTY_APPLICATIONS}
          />
          {variables.pageCount !== null && variables.pageCount > 1 && (
            <Pagination {...paginationProps} />
          )}
        </TableGridWithPaginationComponent>
      )}
    </Fragment>
  )
}

export default Variables
