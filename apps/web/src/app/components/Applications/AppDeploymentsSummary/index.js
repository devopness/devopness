import React, { useState, useEffect } from 'react'
import moment from 'moment'
import { navigate } from '@reach/router'

import { useNotifications } from 'app/hooks/notification'
import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'

import Button from 'app/components/core/Button'
import Loader from 'app/components/core/Loader'
import TableLayout from 'app/components/core/TableLayout'
import DialogAddDeploymentBranch from 'app/components/Applications/DialogAddDeployment'
import Table, { Column } from 'app/components/core/Table'

import {
  Text,
  ActionsContainer,
} from './styled'

const columns = [
  { id: 'created_at', name: 'Start Time' },
  { id: 'commitBy', name: 'Commited By' },
  { id: 'deployBy', name: 'Deployed By' },
  { id: 'branchCommit', name: 'Branch/Commit' },
  { id: 'actions', name: 'Actions' },
]

const DeploymentsTable = (props) => {
  const [deployDialogOpen, setDeployDialog] = useState(false)

  const { openedApplication } = useApplications()
  const {
    appDeployments,
    addDeployment,
    fetchDeploymentsByAppId,
    resetDeploymentsSuccess,
    resetAppDeployments
  } = useDeployments()

  const onDeploy = (repositoryInfo) => {
    const data = {
      'type': 'deploy',
      'branch': repositoryInfo.branch,
      'hash': repositoryInfo.commit.hash
    }
    addDeployment(data, openedApplication.id)
    fetchDeploymentsByAppId()
    setDeployDialog(false)
  }

  const { notifySuccess } = useNotifications()

  const { data, success } = appDeployments
  const tableItems = data && data.map(item => ({
    ...item,
    commitBy: item.commit.author_name,
    deployBy: item.triggered_by_user.name,
    branchCommit: `${item.commit.branch}/${item.commit.hash
      .slice(item.commit.hash.length - 8)} : ${item.commit.message}`,
    highlight: item.status === 'pending',
  })).reverse()

  const getItemById = (itemId) => tableItems.find(({ id }) => id === itemId)

  const statusButton = (itemId) => {
    const status = getItemById(itemId).status

    return (
      <Button
        medium
        background={
          status === 'completed'
            ? 'success'
            : 'error'
        }
      >
        {status.toUpperCase()}
      </Button>
    )
  }

  const closeDeployDialog = () => {
    setDeployDialog(false)
  }
  useEffect(() => {
    if (success) {
      notifySuccess(success)
      fetchDeploymentsByAppId()
      resetDeploymentsSuccess()
    }
  }, [success])
  useEffect(() => {
    return () => { resetAppDeployments() }
  }, [])

  return data ? (
    <>

      <DialogAddDeploymentBranch
        handleClose={closeDeployDialog}
        modalIsVisible={deployDialogOpen}
        onConfirmClick={onDeploy}
      />
      <TableLayout>
        <Table
          {...props}
          lastOnRight
          data={tableItems || []}
          columns={columns}
        >
          <Column columnId='created_at' size={3}>
            {(value, id) => (
              <>
                {statusButton(id)}
                <Text
                  small
                  variant='span'
                >
                  {moment.utc(value).local().format('LLL')}
                </Text>

              </>
            )}
          </Column>

          <Column columnId='commitBy' size={2}>
            {(value, id) => (
              <Text
                small
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='deployBy' size={2}>
            {(value, id) => (
              <Text
                small
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='branchCommit' size={3}>
            {(value, id) => (
              <Text
                small
              >
                {value}
              </Text>
            )}
          </Column>

          <Column columnId='actions' size={2}>
            {(value, id) => (
              <ActionsContainer>
                <Button
                  medium
                  variant='text'
                  color='primary'
                >
                  Re-Deploy
                </Button>

                <Button
                  medium
                  onClick={() => navigate(`deployments/${id}/`)}
                >
                  Logs
                </Button>
              </ActionsContainer>
            )}
          </Column>

        </Table>
      </TableLayout>
    </>
  ) : <Loader />
}

export default DeploymentsTable
