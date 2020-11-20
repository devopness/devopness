import React from 'react'
import PropTypes from 'prop-types'
import range from 'lodash/range'
import isFunction from 'lodash/isFunction'
import Text from 'app/components/core/Text'
import { TableCell, MAX_COLUMNS } from './styled'

const Column = ({
  itemId,
  columnId,
  value,
  children,
  ...restProps
}) => {
  return (
    <TableCell
      key={columnId}
      {...restProps}
    >
      {isFunction(children)
        ? children(value, itemId)
        : (
          <Text
            className='translate'
            small
            variant='span'
            color='secondVariant'
          >
            {children}
          </Text>
        )
      }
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
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
    PropTypes.number,
    PropTypes.array,
  ]),
  size: PropTypes.oneOf(columnSizes),
  children: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.node,
    PropTypes.array,
  ]),
}

Column.defaultProps = {
  children: value => value,
}

export default Column
