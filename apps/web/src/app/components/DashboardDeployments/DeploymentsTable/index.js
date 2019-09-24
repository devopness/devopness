import React from 'react'
import PropTypes from 'prop-types'

import Table, { Column } from 'app/components/core/Table'

import { Button } from './styled'

const columns = [
  { id: 'name', name: 'Name key' },
  { id: 'actions', name: 'Actions' },
]

const data = [
  { id: 'name', name: 'Name key' },
  { id: 'actions', name: 'Actions' },
]

const DeploymentsTable = ({ onDeleteKey, ...rest }) => {
  return (
    <>
      <Table
        {...rest}
        lastOnRight
        data={data}
        columns={columns}
      >
        <Column columnId='name' size={10} />

        <Column columnId='actions' size={2}>
          {(value, id) => (
            <Button
              small
              borderOpacity={0.8}
              key={id}
              color='error'
              background='white'
              variant='outlined'
            >
              Delete
            </Button>
          )}
        </Column>
      </Table>
    </>
  )
}

DeploymentsTable.propTypes = {
  onDeleteKey: PropTypes.func.isRequired,
}

export default DeploymentsTable
