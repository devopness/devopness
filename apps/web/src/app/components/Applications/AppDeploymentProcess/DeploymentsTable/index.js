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

const DeploymentsTable = ({ data, currentStep, currentStatus }) => {
  if (!data) return null

  const getHeaderColor = () => {
    const highlightColors = {
      'in-progress': 'primary',
      pending: 'primary',
      completed: 'success',
      failed: 'error',
    }
    return highlightColors[currentStatus]
  }

  const getHighlightColor = () => {
    const highlightColors = {
      pending: 'running',
      completed: 'white',
      failed: 'error',
    }
    return highlightColors[currentStatus]
  }

  const getItemById = (itemId) =>
    tableItems.find(({ id }) => id === itemId)

  const getItemHighlightById = (itemId) =>
    currentStatus === 'completed' ? false : getItemById(itemId).highlight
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
        totalTime: item.completed_at
          ? moment(item.completed_at).from(moment(item.created_at), true)
          : moment.utc(item.created_at).fromNow(true)
      }
    }
  })

  return (
    <>
      <Table
        lastOnRight
        data={tableItems}
        columns={columns}
        highLightColor={getHighlightColor()}
        headerColor={getHeaderColor()}
      >
        <Column columnId='name' size={5}>
          {(value, id) => (
            <Text
              small
              color={getItemById(id).status}
              highlight={getItemHighlightById(id)}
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
                highlight={getItemHighlightById(id)}
              >
                {`${moment.utc(value.created_at).local().format('h:mm A')}`}
              </Text>
              <Text
                small
                variant='span'
                color='secondVariant'
                highlight={getItemHighlightById(id)}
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
            const highlight = getItemHighlightById(id)
            return (
              <ContainerInfo>
                <Text
                  small
                  variant='span'
                  color='secondVariant'
                  highlight={highlight}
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
            const highlight = getItemHighlightById(id)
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
  currentStatus: PropTypes.string,
}

export default DeploymentsTable
