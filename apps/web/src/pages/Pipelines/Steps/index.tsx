import React, { Fragment } from 'react'
import { Column } from 'react-table'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import usePipeline from 'src/services/hooks/pipeline'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface PipelineStepsProps {
  pipelineId: string
}

interface StepData {
  id: number
  name: string
  command: string
  is_auto_generated: number
  actions?: any
}

const PipelineSteps = ({ pipelineId }: PipelineStepsProps) => {
  const { isLoading, pipeline } = usePipeline(Number(pipelineId))

  const handleAddTooltipCell = (value: string) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  const columns: Column<StepData>[] = [
    {
      accessor: 'name',
      Header: 'Steps',
      Cell: (data) => <Fragment>{data.row.original.name || '—'}</Fragment>,
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data) => {
        if (data.row.original.command) {
          return handleAddTooltipCell(data.value)
        } else if (data.row.original.command) {
          return (
            <CopyToClipboard index={`command${data.row.index}`}>
              {handleAddTooltipCell(data.row.original.command)}
            </CopyToClipboard>
          )
        }
        return <Fragment>-</Fragment>
      },
    },
    {
      accessor: 'is_auto_generated',
      Header: '',
      Cell: (data) => {
        const { is_auto_generated } = data.row.original
        if (!is_auto_generated) {
          return <Fragment />
        }
        return <Fragment>Auto generated Step</Fragment>
      },
    },
  ]

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.application_pipelines}
      isEmpty={!pipeline?.data?.steps?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
    >
      <Table<StepData>
        columns={columns}
        data={pipeline?.data?.steps}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default PipelineSteps
