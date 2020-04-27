import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useRepositories } from 'app/redux/repositories'
import { useProviders } from 'app/redux/providers'

import TableLayout from 'app/components/core/TableLayout'
import DeleteDialog from 'app/components/core/DeleteDialog'
import DialogAddDeploymentBranch from 'app/components/Applications/DialogAddDeployment'

import {
  Table,
  Column,
  Text,
  Button,
  ActionsControl,
} from './styled'
import SubMenu from 'app/components/core/SubMenu/index'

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
  const { resetOpenedProvider } = useProviders()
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
    resetOpenedApplication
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

  const ondDelete = () => {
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
    resetOpenedApplication()
    resetOpenedRepository()
    resetOpenedProvider()
  }, [openedApplication])

  useEffect(() => {
    resetAppDeployments()
  }, [appDeployments?.data])

  useEffect(() => {
    applications?.success && fetchApplications(openedProject.id)
  }, [applications && applications.success])

  const menu = {
    titles: ['All Applications'],
    buttons: [{
      label: 'Create',
      onClick: () => navigate('new/')
    }]
  }

  if (!data) return null

  console.log(data);

  return (
    <>
      <DeleteDialog
        isOpen={deleteDialogOpen}
        label='You are about to delete this application.'
        item={item}
        onDelete={ondDelete}
        handleClose={closeDeleteDialog}
      />

      <DialogAddDeploymentBranch
        handleClose={closeDeployDialog}
        modalIsVisible={deployDialogOpen}
        onConfirmClick={onDeploy}
      />
      <SubMenu menu={menu} />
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
                  borderOpacity={0.8}
                  variant={'outlined'}
                  color='error'
                  background={'white'}
                  onClick={() => openDeleteDialog(id)}
                >
                  Delete
                </Button>

                <Button
                  small
                  borderOpacity={0.8}
                  background={'white'}
                  variant={'outlined'}
                  color='primary'
                  onClick={() => navigate(`${id}/`)}
                >
                  Details
                </Button>

                <Button
                  small
                  borderOpacity={0.8}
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
