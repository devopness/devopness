import React, { useState } from 'react'

import Section from 'app/components/core/Section'
// import NoState from 'app/components/core/Section/NoState'
import DialogAddDeploymentAccount from 'app/components/DialogAddDeploymentAccount'

// import coloredLogo from 'assets/images/zero_state.svg'

import DeploymentsTable from './DeploymentsTable'

const DashboardDeployments = () => {
  const [isInInitialState, setIsInInitialState] = useState(true)
  const [deployments, setDeployments] = useState(false)

  const handleClick = () => (
    setIsInInitialState(!isInInitialState)
  )

  const handleNextStage = () => (
    setDeployments(!deployments)
  )
  return (
    <Section title='Deployments' >
      {isInInitialState
        ? <DeploymentsTable />
        : <DialogAddDeploymentAccount
          handleReturn={handleClick}
          handleNextStage={handleNextStage}
        />
      }
    </Section >
  )
}

export default DashboardDeployments
