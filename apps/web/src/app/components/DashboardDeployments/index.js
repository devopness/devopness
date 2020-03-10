import React, { useState, useEffect } from 'react'

import { useDeployments } from 'app/redux/deployments'

import TableLayout from 'app/components/core/TableLayout'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'

const DashboardDeployments = () => {
  const [currentStep, setCurrentStep] = useState(0)

  const {
    openedDeployment
  } = useDeployments()
  const data = openedDeployment && openedDeployment.steps && openedDeployment.steps

  const isDeploying = data && (data.filter((item) =>
    item.status === 'pending'
  ).length > 0)

  const getCurrentStep = () => {
    let currentStep = 0

    if (data) {
      for (var i = 0; i < data.length; i++) {
        if (data[i].status === 'pending') {
          currentStep = i + 1
          break
        }
      }
    }
    return currentStep
  }

  useEffect(() => {
    if (data && data.length > 0) {
      setCurrentStep(getCurrentStep())
    }
  }, [data])

  return (

    <TableLayout header={null}>
      <DeploymentsHeader
        label={openedDeployment && openedDeployment.commit && openedDeployment.commit.repository}
        data={data}
        currentStep={currentStep}
      />

      <DeploymentsTable
        data={data}
        currentStep={currentStep}
        isDeploying={isDeploying}
      />
    </TableLayout>

  )
}

export default DashboardDeployments
