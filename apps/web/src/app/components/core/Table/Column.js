import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import range from 'lodash/range'

const MAX_COLUMNS = 12

const Column = ({
  itemId,
  columnId,
  value,
  children,
  className,
  size,
  ...rest
}) => {
  const isChildrenFunc = typeof children === 'function'

  return (
    <td
      className={className}
      key={columnId}
      {...rest}
    >
      {isChildrenFunc ? children(value, itemId) : children}
    </td>
  )
}

const columnSizes = range(1, MAX_COLUMNS)

Column.propTypes = {
  itemId: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
  columnId: PropTypes.string.isRequired,
  value: PropTypes.string,
  size: PropTypes.oneOf(columnSizes),
  children: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
  className: PropTypes.string,
}

Column.defaultProps = {
  children: null,
}

const getColumnSize = ({ size }) => {
  if (size) {
    return `${size * 100 / MAX_COLUMNS}%`
  }

  return 'unset'
}

export default styled(Column)`
  height: 40px;
  vertical-align: bottom;
  padding: 0 20px;
  width: ${getColumnSize};
`
