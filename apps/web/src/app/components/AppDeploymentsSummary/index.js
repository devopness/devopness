import React from 'react'
import moment from 'moment'
import { navigate } from '@reach/router'

import TableLayout from 'app/components/core/TableLayout'
import { useDeployments } from 'app/redux/deployments'

import {
  StatusButton,
  Button,
  Text,
  Table,
  Column,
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
  const { appDeployments } = useDeployments()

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

  const getItemById = (itemId) =>
    tableItems.find(({ id }) => id === itemId)

  const statusButton = (itemId) => {
    const status = getItemById(itemId).status
    return (
      <StatusButton small>
        {status.toUpperCase()}
      </StatusButton>
    )
  }

  return (
    <TableLayout title='Last deployments' buttonMessage='DEPLOY' >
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
  )
}

export default DeploymentsTable
