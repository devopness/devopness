import React from 'react'
import moment from 'moment'

import Table, { Column } from 'app/components/core/Table'

import { StatusButton, Button, Text } from './styled'

const columns = [
  { id: 'execution', name: 'Execution Time' },
  { id: 'commit', name: 'Commit' },
  { id: 'time', name: 'Time' },
]

const genRandDate = () => (new Date(+(new Date()) - Math.floor(Math.random() * 10000000000))).toString()

const data = [
  { id: 3, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'running', highlight: true },
  { id: 1, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 2, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'error' },
  { id: 4, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 5, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 6, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 7, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
]

const DeploymentsTable = (props) => {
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
          {/* TODO: add success label */}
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
                // color='primary'
                color={!highlight ? status : 'white'}
                background={highlight ? status : 'white'}
                variant={highlight ? 'contained' : 'outlined'}
              // variant='outlined'
              >
                {/* TODO: add success label */}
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
