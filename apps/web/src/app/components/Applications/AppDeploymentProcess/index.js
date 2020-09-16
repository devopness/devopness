import React, { useEffect } from 'react'
import find from 'lodash/find'

import { useDeployments } from 'app/redux/deployments'
import { useActions } from 'app/redux/actions'

import TableLayout from 'app/components/core/TableLayout'
import Loader from 'app/components/core/Loader'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'

const AppDeploymentProcess = () => {
  const { openedDeployment, fetchDeployment } = useDeployments()
  const { getFilteredActionsByResource } = useActions()

  const currentPendingAction = find(
    getFilteredActionsByResource('deployment'),
    action => action.resource_id === openedDeployment.data?.id
  )

  useEffect(() => {
    if (openedDeployment.data && !openedDeployment.loading && currentPendingAction) {
      const { status, current_step } = openedDeployment.data

      if (currentPendingAction.servers[0].status !== status || currentPendingAction.servers[0].current_step !== current_step) {
        fetchDeployment(openedDeployment.data?.id)
      }
    }
  }, [currentPendingAction])

  return openedDeployment.data && openedDeployment.data?.current_step
    ? (
      <TableLayout >
        <DeploymentsHeader
          currentStatus={openedDeployment.data?.status}
          label={openedDeployment.data?.commit?.repository}
          data={openedDeployment.data?.steps}
          currentStep={openedDeployment.data?.current_step}
        />
        <DeploymentsTable
          currentStatus={openedDeployment.data?.status}
          data={openedDeployment.data?.steps}
          currentStep={openedDeployment.data?.current_step}
        />
      </TableLayout>
    ) : <Loader variant='circle' text='Loading deployment steps...' paddingTop='42px' />
}

export default AppDeploymentProcess
