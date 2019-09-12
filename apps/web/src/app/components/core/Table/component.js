import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

const Table = ({
  columns,
  data,
  className,
  children,
}) => {
  const getColumns = () => columns.map(column => (
    <th key={column.id}>
      {column.name}
    </th>
  ))

  const renderDataColumns = () => data.map(row => (
    <tr>
      {React.Children.map(children, (child) => {
        const { id } = child.props
        return React.cloneElement(
          child,
          {
            value: row[id],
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

export default styled(Table)`
  & > thead {
    height: 100px;
    background-color: purple;
  }
`
