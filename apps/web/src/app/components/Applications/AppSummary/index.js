import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useRepositories } from 'app/redux/repositories'
import { useProviders } from 'app/redux/providers'

import Button from 'app/components/core/Button'
import TableLayout from 'app/components/core/TableLayout'
import DeleteDialog from 'app/components/core/DeleteDialog'
import DialogAddDeploymentBranch from 'app/components/Applications/DialogAddDeployment'
import Table, { Column } from 'app/components/core/Table'

import {
  Text,
  ActionsControl,
} from './styled'

const columns = [
  { id: 'name', name: 'Name' },
  { id: 'framework', name: 'framework' },
  { id: 'space1', name: '' },
  { id: 'programming_language', name: 'programming language' },
  { id: 'public_directory', name: 'Public Directory' },
  { id: 'actions', name: 'Actions' },
]
const AppSummary = (props) => {
  const [deleteDialogOpen, setDeleteDialog] = useState(false)
  const [deployDialogOpen, setDeployDialog] = useState(false)
  const [item, setDeleteItem] = useState({})

  const { resetOpenedRepository } = useRepositories()
  const { resetOpenedProvider, openedProvider } = useProviders()
  const { openedProject } = useProjects()
  const {
    addDeployment,
    fetchDeploymentsByAppId,
    resetAppDeployments,
    appDeployments
  } = useDeployments()

  const {
    applications,
    openedApplication,
    deleteApplication,
    fetchApplications,
    selectApplication,
    resetApplications,
  } = useApplications()

  const data = applications && applications.data

  const openDeleteDialog = (id) => {
    const currentSelection = data.find(app => app.id === id)
    setDeleteItem(currentSelection)
    setDeleteDialog(true)
  }

  const closeDeleteDialog = () => {
    setDeleteDialog(false)
  }

  const onDelete = () => {
    resetApplications()
    deleteApplication(item.id)
  }

  const openDeployDialog = (id) => {
    setDeployDialog(true)
    selectApplication(id)
  }

  const closeDeployDialog = () => {
    setDeployDialog(false)
  }

  const onDeploy = (repositoryInfo) => {
    const data = {
      'type': 'deploy',
      'branch': repositoryInfo.branch,
      'hash': repositoryInfo.commit.hash
    }
    addDeployment(data, openedApplication.id)
    navigate(`${openedApplication.id}/`)
    fetchDeploymentsByAppId()
  }
  useEffect(() => {
    fetchApplications()
  }, [])

  useEffect(() => {
    resetOpenedRepository()
    resetOpenedProvider()
  }, [openedProvider])

  useEffect(() => {
    resetAppDeployments()
  }, [appDeployments])

  useEffect(() => {
    applications?.success && fetchApplications(openedProject.id)
  }, [applications && applications.success])

  if (!data) return null

  return (
    <>
      <DeleteDialog
        isOpen={deleteDialogOpen}
        label='You are about to delete this application.'
        item={item}
        onDelete={onDelete}
        handleClose={closeDeleteDialog}
      />

      <DialogAddDeploymentBranch
        handleClose={closeDeployDialog}
        modalIsVisible={deployDialogOpen}
        onConfirmClick={onDeploy}
      />
      <TableLayout>
        <Table
          {...props}
          lastOnRight
          data={data}
          columns={columns}
        >

          <Column columnId='name' size={1} >
            {(value, id) => (
              <Text
                variant='span'
                color='secondVariant'
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='framework' size={3} >
            {(value, id) => (
              <Text
                variant='span'
                color='secondVariant'
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='space1' size={1} />

          <Column columnId='programming_language' size={2} >
            {(value, id) => (
              <Text
                variant='span'
                color='secondVariant'
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='public_directory' size={3} >
            {(value, id) => (
              <Text
                variant='span'
                color='secondVariant'
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='actions' size={10} >
            {(value, id) => (
              <ActionsControl
                key={id}
              >
                <Button
                  small
                  variant='outlined'
                  color='error'
                  background='white'
                  borderOpacity='0.8'
                  onClick={() => openDeleteDialog(id)}
                >
                  Delete
                </Button>

                <Button
                  small
                  variant='outlined'
                  color='primary'
                  background='white'
                  borderOpacity='0.8'
                  onClick={() => navigate(`${id}/`)}
                >
                  Details
                </Button>

                <Button
                  small
                  borderOpacity='0.8'
                  onClick={() => openDeployDialog(id)}
                >
                  Deploy
                </Button>

              </ActionsControl>
            )}
          </Column>
        </Table>
      </TableLayout>
    </>
  )
}

export default AppSummary
