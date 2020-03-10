import React from 'react'
import moment from 'moment'
import PropTypes from 'prop-types'

import { Column } from 'app/components/core/Table'

import { Table, Button, Text, ContainerInfo } from './styled'

const columns = [
  { id: 'name', name: 'Step' },
  { id: 'time', name: 'Time' },
  { id: 'stage', name: 'Status' },
  { id: 'action', name: 'Actions' },
]

const DeploymentsTable = ({ data, currentStep, isDeploying }) => {
  if (!data) return null
  console.log(data)

  const tableItems = data.map((item, index) => {
    return {
      ...item,
      highlight: index + 1 === currentStep,
      time: {
        created_at: item.created_at,
        completed_at: item.completed_at,
      },
      stage: {
        status: item.status,
        totalTime: item.completed_at ? moment(item.completed_at).from(moment(item.created_at), true) : moment(item.created_at).fromNow(true)
      }
    }
  })

  const getItemById = (itemId) =>
    tableItems.find(({ id }) => id === itemId)

  return (
    <>
      <Table
        lastOnRight
        data={tableItems}
        columns={columns}
        highlight={isDeploying}
        highLightColor='running'
      >
        <Column columnId='name' size={5}>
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

        <Column columnId='time' size={5}>
          {(value, id) => (
            <ContainerInfo>
              <Text
                small
                variant='span'
                color='secondVariant'
                highlight={getItemById(id).highlight}
              >
                {`${moment.utc(value.created_at).local().format('h:mm A')}`}

              </Text>

              <Text
                small
                variant='span'
                color='secondVariant'
                highlight={getItemById(id).highlight}
              >
                {
                  value.completed_at
                    ? `${moment.utc(value.completed_at).local().format('h:mm A')}`
                    : '--:--'
                }
              </Text>

            </ContainerInfo>
          )}
        </Column>

        <Column columnId='stage' size={2}>
          {(value, id) => {
            const { highlight } = getItemById(id)
            return (
              <ContainerInfo>
                <Text
                  small
                  variant='span'
                  color='secondVariant'
                  highlight={getItemById(id).highlight}
                >
                  {`${value.totalTime}`}
                </Text>

                <Button
                  small
                  withoutHover
                  borderOpacity={0.8}
                  key={id}
                  color={'white'}
                  background={highlight ? 'running' : 'primary'}
                  variant={highlight ? 'contained' : 'outlined'}
                >
                  {value.status}
                </Button>
              </ContainerInfo>
            )
          }}
        </Column>

        <Column columnId='action' size={2}>
          {(value, id) => {
            const { highlight } = getItemById(id)
            return (

              <Button
                small
                withoutHover
                borderOpacity={0.8}
                key={id}
                color={'white'}
                background={highlight ? 'running' : 'primary'}
                variant={highlight ? 'contained' : 'outlined'}
              >
                LOGS
              </Button>
            )
          }}
        </Column>
      </Table>
    </>
  )
}

DeploymentsTable.propTypes = {
  data: PropTypes.array,
  currentStep: PropTypes.number,
  isDeploying: PropTypes.bool,
}

export default DeploymentsTable
