import React from 'react'
import moment from 'moment'

import Table, { Column } from 'app/components/core/Table'

import { StatusButton, Button, Text } from './styled'
import { useDeployments } from 'app/redux/deployments'

const columns = [
  { id: 'execution', name: 'Execution Time' },
  { id: 'commit', name: 'Commit' },
  { id: 'time', name: 'Time' },
]

const DeploymentsTable = (props) => {
  const { deployments } = useDeployments()
  const { data } = deployments
  const isDeploying = data && data[0] && data[0].highlight

  const getItemById = (itemId) =>
    data.find(({ id }) => id === itemId)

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
        data={data}
        columns={columns}
        highlight={isDeploying}
      >
        <Column columnId='execution' size={5}>
          {(value, id) => (
            <>
              {statusButton(id)}
              <Text
                small
                variant='span'
                color='secondVariant'
                highlight={getItemById(id).highlight}
              >
                {`Executed ${moment(value).fromNow()}`}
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
              {value}
            </Text>
          )}
        </Column>

        <Column columnId='time' size={2}>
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
