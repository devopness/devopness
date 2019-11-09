import React, { useState, useEffect } from 'react'

import Section from 'app/components/core/Section'
import DialogAddDeploymentBranch from 'app/components/DialogAddDeployment'

import { useProfile } from 'app/redux/profile'
import { useActions } from 'app/redux/actions'
import { useDeployments } from 'app/redux/deployments'

import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import DeploymentsAddProject from './DeploymentsAddAccountForm'
import DeploymentsNoState from './DeploymentsNoState'

import { BodyContainer, TableContainer } from './styled'

const DashboardDeployments = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [deploymentsCount, setDeploymentsCount] = useState(0)
  const [isAddingDeployment, setIsAddingDeployment] = useState(false)
  const [activeDeployments, setActiveDeployments] = useState(undefined)

  const { actions, getPendingFilteredActions } = useActions()
  const {
    selectedProvider,
    selectedRepos,
    profile
  } = useProfile()
  const {
    creatingDeployment,
    addDeployments,
    updateCreatingDeployment,
    fetchDeployments
  } = useDeployments()

  const toggleModal = () => setIsModalOpen(!isModalOpen)
  const onDeployClick = () => toggleIsAddingDeployment()
  const toggleIsAddingDeployment = () => (
    setIsAddingDeployment(!isAddingDeployment)
  )

  // Update deployments status based on actions
  useEffect(() => {
    const deploymentsPendingActions = getPendingFilteredActions('deployment')
    if (deploymentsPendingActions && deploymentsPendingActions.length) {
      // eslint-disable-next-line no-debugger
      debugger
      setActiveDeployments(deploymentsPendingActions[0])
      setDeploymentsCount(deploymentsPendingActions.length)
    } else {
      if (deploymentsCount > 0) {
        fetchDeployments()
        setDeploymentsCount(0)
      }
      setActiveDeployments(undefined)
    }
  }, [actions.actions])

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
                activeDeployments={activeDeployments}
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
