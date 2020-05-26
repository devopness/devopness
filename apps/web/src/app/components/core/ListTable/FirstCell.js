import React from 'react'
import PropTypes from 'prop-types'

import { FirstCellWrapper, CellIcon, CellValue } from './styled'
import iconLoader from 'app/helpers/iconLoader'

const FirstCell = ({ icon, value, color }) => (
  <FirstCellWrapper>
    <CellIcon color={color}>{ iconLoader(icon) }</CellIcon>
    <CellValue>{ value }</CellValue>
  </FirstCellWrapper>
)

FirstCell.propTypes = {
  icon: PropTypes.string,
  value: PropTypes.string,
  color: PropTypes.string
}

export default FirstCell
