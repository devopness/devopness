import React from 'react'
import PropTypes from 'prop-types'
import range from 'lodash/range'
import isFunction from 'lodash/isFunction'

import { TableCell, MAX_COLUMNS } from './styled'

const Column = ({
  itemId,
  columnId,
  value,
  children,
  ...restProps
}) => {
  // eslint-disable-next-line no-debugger
  // debugger
  return (
    <TableCell
      key={columnId}
      {...restProps}
    >
      {isFunction(children)
        ? children(value, itemId)
        : children}
    </TableCell>
  )
}

const columnSizes = range(1, MAX_COLUMNS)

Column.propTypes = {
  columnId: PropTypes.string.isRequired,
  itemId: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  value: PropTypes.string,
  size: PropTypes.oneOf(columnSizes),
  children: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.node,
  ]),
}

Column.defaultProps = {
  children: value => value,
}

export default Column
