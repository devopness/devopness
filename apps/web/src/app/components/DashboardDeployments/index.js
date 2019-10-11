import React, { useState } from 'react'

import Section from 'app/components/core/Section'
import DialogAddDeploymentBranch from 'app/components/DialogAddDeployment'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import DeploymentsAddProject from './DeploymentsAddAccountForm'
import DeploymentsNoState from './DeploymentsNoState'

import { useProfile } from 'app/redux/profile'
import { useDeployments } from 'app/redux/deployments'
import { BodyContainer, TableContainer } from './styled'

const DashboardDeployments = () => {
  const [isAddingDeployment, setIsAddingDeployment] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { creatingDeployment, addDeployments, updateCreatingDeployment } = useDeployments()
  const { selectedProvider, selectedRepos, profile } = useProfile()

  const toggleModal = () => setIsModalOpen(!isModalOpen)
  const onDeployClick = () => toggleIsAddingDeployment()

  const toggleIsAddingDeployment = () => (
    setIsAddingDeployment(!isAddingDeployment)
  )

  const handleAddBranch = branch => {
    updateCreatingDeployment({ branch })
    const deploymentObject = {
      'author_name': creatingDeployment.project.user_name,
      'author_email': profile.data.email,
      'repo_name': creatingDeployment.project.full_name,
      'repo_source': selectedProvider,
      'hash': branch.commit.hash,
      'branch': branch.name,
    }

    addDeployments(deploymentObject)

    isAddingDeployment && toggleIsAddingDeployment()
    isModalOpen && toggleModal()
  }

  const handleAddProject = project => {
    updateCreatingDeployment({ project })
    toggleModal()
  }

  return (
    <Section title='Deployments' >

      <DialogAddDeploymentBranch
        handleClose={toggleModal}
        modalIsVisible={isModalOpen}
        onConfirmClick={handleAddBranch}
      />

      {isAddingDeployment
        // Show in-place deploy dialog
        ? (
          <DeploymentsAddProject
            onConfirmClick={handleAddProject}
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
