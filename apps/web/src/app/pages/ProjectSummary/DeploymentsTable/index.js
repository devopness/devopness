import React from 'react'
import moment from 'moment'

import {
  StatusButton,
  Button,
  Text,
  Table,
  Column,
} from './styled'
// import { useDeployments } from 'app/redux/deployments'

const columns = [
  { id: 'created_at', name: 'Execution Time' },
  { id: 'space1', name: '' },
  { id: 'commit', name: 'Commit' },
  { id: 'space2', name: '' },
  { id: 'updated_at', name: 'Web App' },
]

const DeploymentsTable = (props) => {
  // const { deployments } = useDeployments()
  // console.log(deployments)
  // TODO remove mockdata and replace to deployments
  // const { data } = deployments

  const data = []

  if (!data) return null

  const tableItems = data.map(item => ({
    ...item,
    highlight: item.status === 'pending',
  }))
  const isDeploying = tableItems && tableItems[0] && tableItems[0].highlight

  const getItemById = (itemId) =>
    tableItems.find(({ id }) => id === itemId)

  const statusButton = (itemId) => {
    const status = getItemById(itemId).status
    return (
      <StatusButton small background={status}>
        {status.toUpperCase()}
      </StatusButton>
    )
  }

  return (
    <>
      <Table
        {...props}
        lastOnRight
        data={tableItems}
        columns={columns}
        highlight={isDeploying}
      >
        <Column columnId='created_at' size={3} >
          {(value, id) => (
            <>
              {statusButton(id)}
              <Text
                small
                variant='span'
                color='secondVariant'
                highlight={getItemById(id).highlight}
              >
                {`${moment(value).fromNow()}`}
              </Text>

            </>
          )}
        </Column>
        <Column columnId='space1' size={1} />

        <Column columnId='commit' size={4}>
          {(value, id) => (
            <Text
              small
              color={getItemById(id).status}
              highlight={getItemById(id).highlight}
            >
              {value}
            </Text>
          )}
        </Column>
        <Column columnId='space2' size={1} />

        <Column columnId='updated_at' size={3}>
          {(value, id) => {
            const { status, highlight } = getItemById(id)
            return (
              <Button
                small
                withoutHover
                borderOpacity={0.8}
                key={id}
                color={!highlight ? 'primary' : 'white'}
                background={highlight ? status : 'white'}
                variant={highlight ? 'contained' : 'outlined'}
              >
                {moment(value).format('h:mm:ss')}
              </Button>
            )
          }}
        </Column>
      </Table>
    </>
  )
}

export default DeploymentsTable
