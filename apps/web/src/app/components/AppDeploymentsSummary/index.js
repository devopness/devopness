import React, { useState } from 'react'
import moment from 'moment'
import { navigate } from '@reach/router'
import Popover from '@material-ui/core/Popover'

import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'
import TableLayout from 'app/components/core/TableLayout'
import CoreButton from 'app/components/core/Button'
import DialogAddDeploymentBranch from 'app/components/DialogAddDeployment'
import {
  StatusButton,
  Button,
  Text,
  Table,
  Column,
  ActionsContainer,
  HeaderControls,
} from './styled'

const columns = [
  { id: 'created_at', name: 'Start Time' },
  { id: 'commitBy', name: 'Commited By' },
  { id: 'deployBy', name: 'Deployed By' },
  { id: 'branchCommit', name: 'Branch/Commit' },
  { id: 'actions', name: 'Actions' },
]

const DeploymentsTable = (props, { className }) => {
  const [deployDialogOpen, setDeployDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)

  const { openedApplication } = useApplications()
  const { appDeployments, addDeployment, fetchDeploymentsByAppId } = useDeployments()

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

  const { data } = appDeployments
  if (!data) return null

  const tableItems = data.map(item => ({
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
      <StatusButton small>
        {status.toUpperCase()}
      </StatusButton>
    )
  }

  const closeDeployDialog = () => {
    setDeployDialog(false)
  }

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const tableHeader = (
    <>
      <HeaderControls>
        <CoreButton
          variant='icon'
          onClick={handleClick}
          small
        >
          Deploy
        </CoreButton>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          PaperProps={{
            style: {
              backgroundColor: '#0000',
              boxShadow: 'none',
            }
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center',
          }}
        >
          <div> Blazin </div>
        </Popover>

        <CoreButton onClick={() => setDeployDialog(true)} small >
          Deploy
        </CoreButton>
      </HeaderControls>
    </>
  )

  return (
    <>

      <DialogAddDeploymentBranch
        handleClose={closeDeployDialog}
        modalIsVisible={deployDialogOpen}
        onConfirmClick={onDeploy}
      />
      <TableLayout title='Last deployments' header={tableHeader} >
        <Table
          {...props}
          lastOnRight
          data={tableItems}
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
                <Button small onClick={() => {
                }} color='primary' background='white'>
                  Re-Deploy
                </Button>

                <Button onClick={() => {
                  navigate(`deployments/${id}/`)
                }} small>

                  Logs
                </Button>

              </ActionsContainer>
            )}
          </Column>

        </Table>
      </TableLayout>
    </>
  )
}

export default DeploymentsTable
