import React from 'react'
import PropTypes from 'prop-types'
// import styled from 'styled-components'

const Column = ({
  value,
  children,
  className,
}) => {
  const isChildrenFunc = typeof children === 'function'
  return (
    <th>
      {isChildrenFunc ? children(value) : value}
    </th>
  )
}

Column.propTypes = {
  value: PropTypes.string,
  children: PropTypes.any,
  className: PropTypes.string,
}

export default Column
