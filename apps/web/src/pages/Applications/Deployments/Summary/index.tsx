import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import moment from 'moment'
import { SdkModels } from '@devopness/sdk-js'

import empty_applications from 'assets/images/applications_module.svg'

import Button from '../../../../components/Button'
import ListTable from '../../../../app/components/core/ListTable'
import Tooltip from '../../../../app/components/core/Tooltip'
import TimerCounter from '../../../../components/TimerCounter'

import { useDeployments } from '../../../../app/redux/deployments'

import iconLoader from '../../../../helpers/iconLoader'
import { getColor } from '../../../../app/helpers/theme'

import {
  ActionsContainer,
  StatusContent,
  IconContent,
  Link,
  WrapperCommit,
  BranchAndHash
} from './styled'

const Summary = () => {
  const [tableData, setTableData] = useState<SdkModels.Deployment[]>([])

  const {
    applicationDeployments,
    fetchDeploymentsByApplicationId,
    resetApplicationDeploymentsData,
    resetApplicationDeploymentsDone
  } = useDeployments()

  const getStatusColor = (statusName: string) => {
    const statusList = [
      { icon: 'success', status: 'completed', label: 'Success', color: 'success' },
      { icon: 'error', status: 'failed', label: 'Failed', color: 'failed50' },
      { icon: 'snooze', status: 'pending', label: 'Waiting', color: 'gray50' },
      { icon: 'timeroff', status: 'in-progress', label: 'In progress', color: 'progress50' }
    ]

    const [statusObject] = statusList.filter(({ status }) => (status === statusName))

    return statusObject
  }

  const handleFormatData = (date: string) => moment(date).format('DD MMM YYYY, HH:mm a')

  const handleSortDeploymentList = (unorderedDeploymentList: SdkModels.Deployment[], order?: 'asc' | 'desc') => {
    const sortDeploymentListAscending = unorderedDeploymentList
      .sort((a, b) => {
        if (a.created_at && b.created_at) {
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        }
        return 0
      })

    return (order === 'desc') ? sortDeploymentListAscending.reverse() : sortDeploymentListAscending
  }

  const handleTableData = () => {
    const deploymentList: SdkModels.Deployment[] = applicationDeployments.data

    const orderedDeploymentList = handleSortDeploymentList(deploymentList, 'desc')

    const tableListData = orderedDeploymentList.map((deploy) => {
      const branch = deploy.commit?.branch
      const hash = deploy.commit?.hash

      return {
        ...deploy,
        commit: {
          ...deploy.commit,
          branch: (branch && branch?.length >= 25) ? `${branch?.slice(0, 25)}...` : branch,
          hash: hash?.slice(0, 8)
        },
      }
    })

    setTableData(tableListData)
  }

  const counterComponent = (data: any) => {
    const deploy: SdkModels.Deployment = data.row.original
    const { id, started_at, completed_at, status } = deploy

    const { Failed, Pending, Completed } = SdkModels.ActionStatus

    const resetTimer = [Failed, Pending].includes(status)
    const stopTimer = [Completed].includes(status)

    return (<>
      <TimerCounter
        key={id}
        timerStartDate={started_at}
        timerFinalDate={completed_at}
        resetTimer={resetTimer}
        stopTimer={stopTimer}
      />
    </>)
  }

  const handleStatusContent = (data: any) => {
    const deploy: SdkModels.Deployment = data.row.original
    if (deploy.status) {
      const { icon, label, color } = getStatusColor(deploy.status)

      return (<StatusContent key={deploy.id}>
        <IconContent color={color} >{iconLoader(icon, 13)}</IconContent>
        <span>{label}</span>
      </StatusContent>)
    }

    return (<></>)
  }

  const columns = [
    {
      accessor: 'status',
      Header: 'Status',
      Cell: (data: any) => handleStatusContent(data)
    },
    {
      accessor: 'created_at',
      Header: 'Start Time',
      Cell: (data: any) => {
        const createAtTooltip = `${handleFormatData(data.value)} (by ${data.row.original.triggered_by_user.name})`
        return (<Tooltip
          styles={null}
          disabled={false}
          simpleText={false}
          title={createAtTooltip}
          onlyWithEllipsisPoints
        >{createAtTooltip}</Tooltip>)
      }
    },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: (data: any) => counterComponent(data)
    },
    {
      accessor: 'commit',
      Header: 'Branch',
      Cell: (data: any) => {
        const values = data.row.original
        if (!(values.commit?.branch && values.commit?.hash)) {
          return '-'
        }

        return (<Tooltip
          key={data.row.id}
          styles={null}
          disabled={false}
          simpleText={false}
          onlyWithEllipsisPoints={false}
          title={values?.commit.message}
        >
          <Link
            href={values?.commit?.url}
            target='_blank'
          >
            <WrapperCommit>
              <BranchAndHash withEllipsis>{values?.commit.branch}</BranchAndHash>
              <BranchAndHash>({values?.commit.hash})</BranchAndHash>
            </WrapperCommit>
          </Link>
        </Tooltip>)
      }
    },
    {
      accessor: 'action',
      Header: '',
      Cell: (data: any) => (<ActionsContainer key={data.row.id}>
        <Button type='button' typeSize={'medium'} onClick={() => navigate(`${data.row.original?.id}/`)}>
          LOGS
        </Button>
      </ActionsContainer>)
    },
  ]

  useEffect(() => {
    if (applicationDeployments.success) {
      fetchDeploymentsByApplicationId()
      resetApplicationDeploymentsDone()
    }
  }, [
    applicationDeployments.success,
    applicationDeployments.error
  ])

  useEffect(() => {
    if (Array.isArray(applicationDeployments.data)) {
      handleTableData()
    }
  }, [applicationDeployments.data])

  useEffect(() => {
    fetchDeploymentsByApplicationId()

    return () => {
      resetApplicationDeploymentsData()
    }
  }, [])

  return (<ListTable
    columns={columns}
    data={tableData}
    buttons
    loading={applicationDeployments.loading}
    color={getColor('applications')}
    hoverColor={getColor('lightApplications')}
    skeletonImage={empty_applications}
  />)
}

export default Summary
