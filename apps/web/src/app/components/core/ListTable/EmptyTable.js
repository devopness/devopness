import React from 'react'
import PropTypes from 'prop-types'

import currentRoute from 'app/helpers/currentRoute'

import {
  EmptyTableWrapper,
  EmptyTableImage,
  EmptyTableText,
  EmptyTableLessImage
} from './styled'

const EmptyTable = ({ formsListTable, emptyTableMessage, tableModule, color }) => {
  const emptyTableDefaultMessage = `
  You do not have any items created for this module.
  To create use the Add button above.
`

  const getImageByModule = (tableModule) => {
    return currentRoute().empty_module_table[tableModule]
  }

  return (
    <EmptyTableWrapper formsListTable={formsListTable}>
      {
        tableModule
          ? <EmptyTableImage formsListTable={formsListTable} src={getImageByModule(tableModule)} />
          : <EmptyTableLessImage formsListTable={formsListTable} color={color} />
      }
      <EmptyTableText>{ emptyTableMessage || emptyTableDefaultMessage }</EmptyTableText>
    </EmptyTableWrapper>
  )
}

EmptyTable.propTypes = {
  formsListTable: PropTypes.bool,
  emptyTableMessage: PropTypes.string,
  tableModule: PropTypes.string,
  color: PropTypes.string,
}

export default EmptyTable
