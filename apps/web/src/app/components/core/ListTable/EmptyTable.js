import React from 'react'
import PropTypes from 'prop-types'

import {
  EmptyTableWrapper,
  EmptyTableImage,
  EmptyTableText,
  EmptyTableLessImage
} from './styled'

const EmptyTable = ({ formsListTable, emptyTableMessage, emptyImage, color }) => {
  const emptyTableDefaultMessage = `
  You do not have any items created for this module.
  To create use the Add button above.
`

  return (
    <EmptyTableWrapper formsListTable={formsListTable}>
      {
        emptyImage
          ? <EmptyTableImage formsListTable={formsListTable} src={emptyImage} />
          : <EmptyTableLessImage formsListTable={formsListTable} color={color} />
      }
      <EmptyTableText>{ emptyTableMessage || emptyTableDefaultMessage }</EmptyTableText>
    </EmptyTableWrapper>
  )
}

EmptyTable.propTypes = {
  formsListTable: PropTypes.bool,
  emptyTableMessage: PropTypes.string,
  emptyImage: PropTypes.node,
  color: PropTypes.string,
}

export default EmptyTable
