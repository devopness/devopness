import React from 'react'
import PropTypes from 'prop-types'

const Table = ({
  columns,
  data,
  className,
  children,
}) => {
  const getColumns = () => columns.map(column => (
    <td key={column.id}>
      {column.name}
    </td>
  ))

  const renderDataColumns = () => data.map(row => (
    <tr key={row.id}>
      {React.Children.map(children, (child) => {
        const { columnId } = child.props
        return React.cloneElement(
          child,
          {
            value: row[columnId],
            itemId: row.id,
          },
        )
      })}
    </tr>
  ))

  return (
    <table className={className}>
      <thead>
        <tr>
          {getColumns()}
        </tr>
      </thead>
      <tbody>
        {renderDataColumns()}
      </tbody>
    </table>
  )
}

Table.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  className: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
}

export default Table
