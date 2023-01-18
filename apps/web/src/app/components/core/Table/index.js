import React from 'react'
import PropTypes from 'prop-types'

import 'animate.css/animate.min.css'

import {
  TableRow,
  TableHeaderRow,
  TableHeaderCell,
  Table as CustomTable,
} from './styled'
import Column from './Column'

const Table = ({
  columns,
  data,
  children,
  highLightColor,
  ...restProps
}) => {
  const getColumns = () => columns
    .map(column => (
      <TableHeaderCell key={column.id} {...restProps}>
        {column.name}
      </TableHeaderCell>
    ))

  const renderDataColumns = () => data
    .map(tableItem => (
      <TableRow highLightColor={highLightColor} className='animated fadeIn' key={tableItem.id} highlight={tableItem.highlight}>
        {React.Children.map(children, (child) => {
          const { columnId } = child.props
          return React.cloneElement(child,
            {
              value: tableItem[columnId],
              itemId: tableItem.id,
            },
          )
        })}
      </TableRow>
    ))

  return (
    <CustomTable>
      <thead>
        <TableHeaderRow className='animated fadeIn' {...restProps}>
          {getColumns()}
        </TableHeaderRow>
      </thead>

      <tbody>
        {renderDataColumns()}
      </tbody>
    </CustomTable>
  )
}

Table.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  children: PropTypes.node.isRequired,
  highLightColor: PropTypes.string,
}

export default Table
export { Column }
