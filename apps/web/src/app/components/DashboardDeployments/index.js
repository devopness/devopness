import React, { useState } from 'react'
import { get } from 'lodash'

import Section from 'app/components/core/Section'
import DialogAddDeployment from 'app/components/DialogAddDeployment'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import DeploymentsAddAccountForm from './DeploymentsAddAccountForm'
import DeploymentsNoState from './DeploymentsNoState'

import { useDeployments } from 'app/redux/deployments'
import { useProfile } from 'app/redux/profile'
import { BodyContainer, TableContainer } from './styled'

const DashboardDeployments = () => {
  const [isAddingDeployment, setIsAddingDeployment] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // TODO: Start loading when select commit

  const { addDeployments } = useDeployments()
  const { repositories, selectedProvider } = useProfile()
  const selectedRepos = get(repositories, `providers.${selectedProvider}`)

  const onDeployClick = () => {
    toggleModal()
  }

  const toggleIsAddingDeployment = () => (
    setIsAddingDeployment(!isAddingDeployment)
  )

  const toggleModal = () => (
    setIsModalOpen(!isModalOpen)
  )

  const handleAddDeployment = (value) => {
    addDeployments(value)
    isAddingDeployment && toggleIsAddingDeployment()
    isModalOpen && toggleModal()
  }

  return (
    <Section title='Deployments' >

      <DialogAddDeployment
        handleClose={toggleModal}
        modalIsVisible={isModalOpen}
        onConfirmClick={handleAddDeployment}
      />

      {isAddingDeployment
        // Show in-place deploy dialog
        ? (
          <DeploymentsAddAccountForm
            onConfirmClick={toggleModal}
            onCancelClick={toggleIsAddingDeployment}
          />
        )
        : selectedRepos
          // Show Table if has repos
          ? (
            <BodyContainer>
              <DeploymentsHeader
                onDeployClick={onDeployClick}
              />

              <TableContainer>
                <DeploymentsTable />
              </TableContainer>
            </BodyContainer>
          )
          // Show a way to connect with github
          : <DeploymentsNoState />
      }
    </Section>
  )
}

export default DashboardDeployments
