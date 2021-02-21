import React, { Fragment, useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { Cell, Column } from 'react-table'
import moment from 'moment'

import DeleteDialog from '../../../../app/components/core/DeleteDialog'
import Table from '../../../../components/Table'
import Tooltip from '../../../../components/Tooltip'
import Button, { ButtonType } from '../../../../components/Button'
import CopyToClipboard from '../../../../components/CopyToClipboard'

import { getColor } from '../../../../helpers/theme'
import { useApplications } from '../../../../app/redux/applications'
import { useVariables } from '../../../../redux/variables'

import { getImageAssetURLFor } from '../../../../helpers/assets'

import { ActionsContainer } from './styled'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface DeleteVariable {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

interface VariablesData extends SdkModels.Variable {
  projectId: number;
  applicationId: number;
  actions?: any;
}

const Variables = () => {
  const [tableData, setTableData] = useState<VariablesData[]>([])

  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<DeleteVariable | null>()

  const { openedApplication } = useApplications()
  const {
    fetchApplicationVariables,
    variables,
    deleteVariable,
  } = useVariables()

  const handleDeleteDialog = (variableData: Record<string, any>): void => {
    const deleteItem = {
      id: variableData.id,
      name: variableData.key,
      created_at: variableData.created_at,
      updated_at: variableData.updated_at
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem)
  }

  const handleDeleteVariable = (): void => {
    if (deleteItemData?.id) {
      deleteVariable(deleteItemData.id)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const columns: Column<VariablesData>[] = [
    {
      accessor: 'key',
      Header: 'Key',
      Cell: (data: Cell<VariablesData>) => {
        return <CopyToClipboard index={`key${data.row.index}`}>{data.value}</CopyToClipboard>
      }
    },
    {
      accessor: 'value',
      Header: 'Value',
      Cell: (data: Cell<VariablesData>) => {
        if (data.row.original.hidden) {
          return <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
            {data.value}
          </Tooltip>
        }
        return <CopyToClipboard index={`value${data.row.index}`}>
          <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
            {data.value}
          </Tooltip>
        </CopyToClipboard>
      }
    },
    {
      accessor: 'created_at',
      Header: 'Create At',
      Cell: (data: Cell<VariablesData>) => {
        const value = moment(data.value).format('DD MMM YYYY, HH:mm a')
        return (
          <Tooltip title={value} enableOnlyWithEllipsisPoints>
            {value}
          </Tooltip>
        )
      }
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<VariablesData>) => {
        const { id, projectId, applicationId } = data.row.original

        return (
          <ActionsContainer key={data.row.id} >
            <Button
              type='button'
              typeSize={'medium'}
              color={getColor('gray50')}
              icon='edit'
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => {
                navigate(`/projects/${projectId}/applications/${applicationId}/variables/${id}/edit/`)
              }}
            >
              EDIT
            </Button>
            <Button
              type='button'
              typeSize={'medium'}
              color={getColor('gray50')}
              icon='delete'
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => handleDeleteDialog(data.row?.original)}
            >
              REMOVE
            </Button>
          </ActionsContainer>
        )
      }
    },
  ]

  const mountVariableData = (variables: SdkModels.Variable[]) => {
    const projectId = openedApplication.data?.project_id
    const applicationId = openedApplication.data?.id

    if (projectId && applicationId) {
      const variablesData: VariablesData[] = variables.map((variable) => ({
        ...variable,
        projectId,
        applicationId
      }))

      setTableData(variablesData)
    }
  }

  useEffect(() => {
    if (variables.data) {
      mountVariableData(variables.data)
    }
  }, [variables.data])

  useEffect(() => {
    fetchApplicationVariables()
  }, [])

  return (
    <Fragment>
      <DeleteDialog
        label='You are about to delete this variable'
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteVariable}
        item={deleteItemData}
      />
      <Table<VariablesData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightApplications')}
        skeletonImage={EMPTY_APPLICATIONS}
        loading={variables.loading}
        buttonLoadingEffect
      />
    </Fragment>
  )
}

export default Variables
