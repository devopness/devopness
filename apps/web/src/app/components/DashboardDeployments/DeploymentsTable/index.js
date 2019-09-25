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
        highlight={data.some(item => item.highlight)}
        lastOnRight
        data={data}
        columns={columns}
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
                // color={!highlight ? status : 'white'}
                color={!highlight ? 'primary' : 'white'}
                background={highlight ? status : 'white'}
                variant={highlight ? 'contained' : 'outlined'}
              // variant='outlined'
              >
                {/* TODO: Fix hover higlight */}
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
