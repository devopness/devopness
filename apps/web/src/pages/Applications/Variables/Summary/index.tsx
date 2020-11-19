import React, { useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import moment from 'moment'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { useVariables } from '../../../../app/redux/variables'

import ListTable from '../../../../app/components/core/ListTable'
import Tooltip from '../../../../app/components/core/Tooltip'
import DeleteDialog from '../../../../app/components/core/DeleteDialog'
import Button, { ButtonType } from '../../../../components/Button'
import CopyToClipboard from '../../../../components/CopyToClipboard'

import { getColor } from '../../../../app/helpers/theme'

import empty_applications from 'assets/images/applications_module.svg'

import { ActionsContainer } from './styled'

interface DeleteVariable {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

const VariablesSummary = () => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<SdkModels.Variable[]>([])

  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<DeleteVariable | null>()

  const { openedProject } = useProjects()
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
    setDeleteItemData(deleteItem);
  }

  const handleDeleteVariable = (): void => {
    if (deleteItemData?.id) {
      deleteVariable(deleteItemData.id);
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const actions = (data: any) => {
    const { row } = data
    const projectId = openedApplication?.project_id
    const applicationId = openedApplication?.id
    const variableId = row.original.id

    return (
      <ActionsContainer key={row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          color={getColor('gray50')}
          icon='edit'
          buttonType={ButtonType.OutlinedAuxiliary}
          onClick={() => {
            navigate(`/projects/${projectId}/applications/${applicationId}/variables/${variableId}/edit/`)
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
          onClick={() => handleDeleteDialog(row?.original)}
        >
          REMOVE
        </Button>
      </ActionsContainer>
    )
  }

  const setTooltipOfText = (value: string) => (<>
    <Tooltip
      styles={null}
      disabled={false}
      simpleText={false}
      title={value}
      onlyWithEllipsisPoints
    >{value}</Tooltip>
  </>)

  const columns = useMemo(() => [
    {
      accessor: 'key',
      Header: 'Key',
      Cell: (data: any) => {
        return <CopyToClipboard index={`key${data.row.index}`}>{data.value}</CopyToClipboard>
      }
    },
    {
      accessor: 'value',
      Header: 'Value',
      Cell: (data: any) => {
        if (data.row.original.hidden) {
          return setTooltipOfText(data.value)
        }
        return <CopyToClipboard index={`value${data.row.index}`}>{setTooltipOfText(data.value)}</CopyToClipboard>
      }
    },
    {
      accessor: 'created_at',
      Header: 'Create At',
      Cell: (data: any) => setTooltipOfText(moment(data.value).format('DD MMM YYYY, HH:mm a'))
    },
    { accessor: 'actions', Header: '', Cell: (data: any) => actions(data) },
  ], [variables.data])

  useEffect(() => {
    if (variables.data) {
      setTableData(variables.data)
    }

    setLoadData(false)
  }, [variables.data])

  useEffect(() => {
    fetchApplicationVariables()
    setLoadData(true)
  }, [])

  return (
    <>
      <DeleteDialog
        label='You are about to delete this variable'
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteVariable}
        item={deleteItemData}
      />
      <ListTable
        columns={columns}
        data={tableData || []}
        color={getColor('applications')}
        hoverColor={getColor('lightApplications')}
        loading={loadData}
        skeletonImage={empty_applications}
        buttons
      />
    </>
  )
}

export default VariablesSummary
