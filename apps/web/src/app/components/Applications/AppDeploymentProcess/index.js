import React, { useEffect } from 'react'

import { useDeployments } from 'app/redux/deployments'
import { useActions } from 'app/redux/actions'
import SubMenu from 'app/components/core/SubMenu'

import TableLayout from 'app/components/core/TableLayout'
import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import Loader from 'app/components/core/Loader'

const AppDeploymentProcess = () => {
  const { openedDeployment, fetchDeployment } = useDeployments()
  const { getFilteredActionsByResource } = useActions()
  const pendingDeployments = getFilteredActionsByResource('deployment')

  const [currentPendingAction] = openedDeployment?.data?.id && pendingDeployments
    ? pendingDeployments.filter(action => action.resource.id === openedDeployment.data.id) : []
  const menu = {
    titles: ['Deployment Details'],
    buttons: []
  }
  useEffect(() => {
    if (
      openedDeployment?.data?.id &&
      !openedDeployment.loading &&
      currentPendingAction &&
      (
        currentPendingAction.status !== openedDeployment.data.status ||
        currentPendingAction.current_step !== openedDeployment.data.current_step
      )
    ) {
      fetchDeployment(openedDeployment.data.id)
    }
  }, [currentPendingAction])

  return openedDeployment && openedDeployment.data && openedDeployment.data.current_step
    ? (
      <>
        <SubMenu menu={menu} />

        <TableLayout >
          <DeploymentsHeader
            currentStatus={openedDeployment.data.status}
            label={openedDeployment && openedDeployment.data && openedDeployment.data.commit && openedDeployment.data.commit.repository}
            data={openedDeployment.data.steps}
            currentStep={openedDeployment.data.current_step}
          />
          <DeploymentsTable
            currentStatus={openedDeployment.data.status}
            data={openedDeployment.data.steps}
            currentStep={openedDeployment.data.current_step}
          />
        </TableLayout>
      </>
    ) : <Loader variant='circle' text='Loading deployment steps...' paddingTop='42px' />
}

export default AppDeploymentProcess
