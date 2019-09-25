import React, { useState } from 'react'

import Section from 'app/components/core/Section'
// import NoState from 'app/components/core/Section/NoState'
import DialogAddDeploymentAccount from 'app/components/DialogAddDeploymentAccount'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from 'app/components/DeploymentsHeader'
// import coloredLogo from 'assets/images/zero_state.svg'

import { BodyContainer } from './styled'

const DashboardDeployments = () => {
  const [isInInitialState, setIsInInitialState] = useState(true)
  const [deployments, setDeployments] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleDeployClick = () => {
    setIsLoading(!isLoading)
  }

  const handleClick = () => (
    setIsInInitialState(!isInInitialState)
  )

  const handleNextStage = () => (
    setDeployments(!deployments)
  )

  return (
    <Section title='Deployments' >
      {isInInitialState
        ? (
          <BodyContainer>
            <DeploymentsHeader isLoading={isLoading} handleDeployClick={handleDeployClick} />
            <DeploymentsTable />
          </BodyContainer>
        )
        : <DialogAddDeploymentAccount
          handleReturn={handleClick}
          handleNextStage={handleNextStage}
        />
      }
    </Section >
  )
}

export default DashboardDeployments
