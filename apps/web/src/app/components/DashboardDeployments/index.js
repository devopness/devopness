import React, { useState } from 'react'

import Section from 'app/components/core/Section'
import NoState from 'app/components/core/Section/NoState'
import DeploymentsAddAccountForm from 'app/components/DeploymentsAddAccountForm'
import DialogAddDeployment from 'app/components/DialogAddDeployment'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from 'app/components/DeploymentsHeader'
import coloredLogo from 'assets/images/zero_state.svg'
import { useDeployments } from 'app/redux/deployments'

import { BodyContainer } from './styled'

const DashboardDeployments = () => {
  const [isAddingDeploymentAccount, setIsAddingDeploymentAccount] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { deployments, addDeployments } = useDeployments()
  const { data } = deployments

  const handleDeployClick = () => {
    setIsLoading(!isLoading)
  }

  const toggleIsAddingDeploymentAccount = () => (
    setIsAddingDeploymentAccount(!isAddingDeploymentAccount)
  )

  const toggleModal = () => (
    setIsModalOpen(!isModalOpen)
  )

  const handleAddDeployment = (value) => {
    addDeployments(value)
    toggleIsAddingDeploymentAccount()
    toggleModal()
  }

  if (isAddingDeploymentAccount) {
    return (
      <>
        <DeploymentsAddAccountForm
          onConfirmClick={toggleModal}
          onCancelClick={toggleIsAddingDeploymentAccount}
        />
        <DialogAddDeployment
          handleClose={toggleModal}
          modalIsVisible={isModalOpen}
          onConfirmClick={handleAddDeployment}
        />
      </>
    )
  }
  return (
    <Section title='Deployments' >
      {data && data.length
        ? <BodyContainer>
          <DeploymentsHeader isLoading={isLoading} handleDeployClick={handleDeployClick} />
          <DeploymentsTable />
        </BodyContainer>

        : <NoState src={coloredLogo}
          text={['Before starting your project, you must', <br />, 'connect your code']}
          buttonText='Connect to a Github'
          handleClick={toggleIsAddingDeploymentAccount}
        />
      }
    </Section >
  )
}

export default DashboardDeployments
