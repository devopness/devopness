import React, { useState } from 'react'

import Section from 'app/components/core/Section'
import NoState from 'app/components/core/Section/NoState'
import DialogAddDeploymentAccount from 'app/components/DialogAddDeploymentAccount'

// import DeploymentsTable from './DeploymentsTable'
// import DeploymentsHeader from 'app/components/DeploymentsHeader'
import coloredLogo from 'assets/images/zero_state.svg'
import { useDeployments } from 'app/redux/deployments'

// import { BodyContainer } from './styled'

const DashboardDeployments = () => {
  const [isInInitialState, setIsInInitialState] = useState(true)
  // const [isLoading, setIsLoading] = useState(false)
  const [commitDialog, setCommitDialog] = useState(false)
  // { /* <BodyContainer>
  //   <DeploymentsHeader isLoading={isLoading} handleDeployClick={handleDeployClick} />
  //   <DeploymentsTable />
  //   </BodyContainer> */ }
  const { deployments } = useDeployments()
  const { data } = deployments

  // const handleDeployClick = () => {
  //   setIsLoading(!isLoading)
  // }

  const handleClick = () => (
    setIsInInitialState(!isInInitialState)
  )

  const handleNextStage = () => (
    setCommitDialog(!commitDialog)
  )

  return (
    <Section title='Deployments' >
      {isInInitialState && data
        ? <NoState src={coloredLogo}
          text={['Before starting your project, you must', <br />, 'connect your code']}
          buttonText='Connect to a Github'
          handleClick={handleClick} />
        : <DialogAddDeploymentAccount
          handleReturn={handleClick}
          handleNextStage={handleNextStage}
        />
      }
    </Section >
  )
}

export default DashboardDeployments
