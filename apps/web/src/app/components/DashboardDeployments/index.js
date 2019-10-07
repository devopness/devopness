import React, { useState } from 'react'
import { get } from 'lodash'

import Section from 'app/components/core/Section'
import NoState from 'app/components/core/ZeroState'
import DialogAddDeployment from 'app/components/DialogAddDeployment'

import coloredLogo from 'assets/images/zero_state.svg'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import DeploymentsAddAccountForm from './DeploymentsAddAccountForm'

import { useDeployments } from 'app/redux/deployments'
import { useProfile } from 'app/redux/profile'
import { BodyContainer, TableContainer } from './styled'

const DashboardDeployments = () => {
  const [isAddingDeploymentAccount, setIsAddingDeploymentAccount] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // TODO: Start loading when select commit

  const { deployments, addDeployments } = useDeployments()
  const { repositories, providers, selectedProvider } = useProfile()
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

  const handleConnectToGitHub = (value) => {
    const selectedRepos = get(repositories, `providers.${selectedProvider}`)
    const providerLink = get(providers, `links.${selectedProvider}`)
    const showOpenGithub = (
      !selectedRepos ||
      !selectedRepos.length
    )
    showOpenGithub && window.open(providerLink, '_blank')
    // TODO: change handler toggleIsAddingDeploymentAccount when
    // TODO: we should show the "Deploy" button when user has repos setted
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
              handleClick={handleConnectToGitHub}
            />
          )
      }
    </Section >
  )
}

export default DashboardDeployments
