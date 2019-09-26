import React, { useState } from 'react'

import Section from 'app/components/core/Section'
import NoState from 'app/components/core/Section/NoState'
import DialogAddDeployment from 'app/components/DialogAddDeployment'

import coloredLogo from 'assets/images/zero_state.svg'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import DeploymentsAddAccountForm from './DeploymentsAddAccountForm'

import { useDeployments } from 'app/redux/deployments'
import { BodyContainer, TableContainer } from './styled'

const DashboardDeployments = () => {
  const [isAddingDeploymentAccount, setIsAddingDeploymentAccount] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // TODO: Start loading when select commit

  const { deployments, addDeployments } = useDeployments()
  const { data } = deployments
  const isDeploying = data && data[0] && data[0].highlight

  const noStateMessage = (
    <span>
      Before starting your project, you must <br />
      connect your code
    </span>
  )

  const onDeployClick = () => {
    toggleModal()
  }

  const toggleIsAddingDeploymentAccount = () => (
    setIsAddingDeploymentAccount(!isAddingDeploymentAccount)
  )

  const toggleModal = () => (
    setIsModalOpen(!isModalOpen)
  )

  const handleAddDeployment = (value) => {
    addDeployments(value)
    isAddingDeploymentAccount && toggleIsAddingDeploymentAccount()
    isModalOpen && toggleModal()
  }

  return (
    <Section title='Deployments' >

      <DialogAddDeployment
        handleClose={toggleModal}
        modalIsVisible={isModalOpen}
        onConfirmClick={handleAddDeployment}
      />

      {isAddingDeploymentAccount
        ? (
          <DeploymentsAddAccountForm
            onConfirmClick={toggleModal}
            onCancelClick={toggleIsAddingDeploymentAccount}
          />
        )
        : data && data.length
          ? (
            <BodyContainer>
              <DeploymentsHeader
                isLoading={isDeploying}
                onDeployClick={onDeployClick}
              />

              <TableContainer>
                <DeploymentsTable highlight={isDeploying} />
              </TableContainer>
            </BodyContainer>
          )
          : (
            <NoState src={coloredLogo}
              text={noStateMessage}
              buttonText='Connect to a Github'
              handleClick={toggleIsAddingDeploymentAccount}
            />
          )
      }
    </Section >
  )
}

export default DashboardDeployments
