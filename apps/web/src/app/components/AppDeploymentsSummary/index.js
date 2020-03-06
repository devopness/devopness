import React from 'react'
import moment from 'moment'

import Table, { Column } from 'app/components/core/Table'

import { StatusButton, Button, Text } from './styled'
import { useDeployments } from 'app/redux/deployments'

const columns = [
  { id: 'created_at', name: 'Start Time' },
  { id: 'commit', name: 'Commit' },
  { id: 'updated_at', name: 'Update Time' },
]

const DeploymentsTable = (props) => {
  const { appDeployments } = useDeployments()
  const { data } = appDeployments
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
        <Column columnId='created_at' size={5}>
          {(value, id) => (
            <>
              {statusButton(id)}
              <Text
                small
                variant='span'
                color='secondVariant'
                highlight={getItemById(id).highlight}
              >
                {`Created at ${moment(value).fromNow()}`}
              </Text>

            </>
          )}
        </Column>

        <Column columnId='commit' size={5}>
          {(value, id) => (
            <Text
              small
              color={getItemById(id).status}
              highlight={getItemById(id).highlight}
            >
              {value.hash}
            </Text>
          )}
        </Column>

        <Column columnId='updated_at' size={2}>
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
