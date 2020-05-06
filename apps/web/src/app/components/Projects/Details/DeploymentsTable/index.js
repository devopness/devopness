import React from 'react'
import moment from 'moment'

import { useDeployments } from 'app/redux/deployments'
import Table, { Column } from 'app/components/core/Table'

import Button from 'app/components/core/Button'

import {
  Container,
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
  const { projectDeployments } = useDeployments()

  const { data } = projectDeployments
  if (!data) return null

  const tableItems = data.map(item => ({
    ...item,
    commitBy: item.commit.author_name,
    deployBy: item.triggered_by_user.name,
    branchCommit: `${item.commit.branch}/${item.commit.hash
      .slice(item.commit.hash.length - 8)} : ${item.commit.message}`,
    highlight: item.status === 'pending',
  }))

  const getItemById = (itemId) =>
    tableItems.find(({ id }) => id === itemId)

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

  return (
    <Container>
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
                {`Created at ${moment(value).fromNow()}`}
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
              <Button medium>
                Logs
              </Button>
            </ActionsContainer>
          )}
        </Column>

      </Table>
    </Container>
  )
}

export default DeploymentsTable
