import React from 'react'
import PropTypes from 'prop-types'

import {
  EmptyTableWrapper,
  EmptyTableImage,
  EmptyTableText,
  EmptyTableLessImage
} from './styled'

const EmptyTable = ({ smallContainer, emptyTableMessage, emptyImage, color }) => {
  const emptyTableDefaultMessage = `
  You do not have any items created for this module.
  To create use the Add button above.
`

  return (
    <EmptyTableWrapper smallContainer={smallContainer}>
      {
        emptyImage
          ? <EmptyTableImage smallContainer={smallContainer} src={emptyImage} />
          : <EmptyTableLessImage smallContainer={smallContainer} color={color} />
      }
      <EmptyTableText>{emptyTableMessage || emptyTableDefaultMessage}</EmptyTableText>
    </EmptyTableWrapper>
  )
}

EmptyTable.propTypes = {
  smallContainer: PropTypes.bool,
  emptyTableMessage: PropTypes.string,
  emptyImage: PropTypes.node,
  color: PropTypes.string,
}

export default EmptyTable
