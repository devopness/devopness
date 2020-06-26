import React from 'react'
import PropTypes from 'prop-types'

import { FirstCellWrapper, CellIcon, CellValue } from './styled'
import iconLoader from 'app/helpers/iconLoader'
import { getColor } from 'app/helpers/theme'

const FirstCell = ({ icon, value, color }) => (
  <FirstCellWrapper>
    <CellIcon color={color || getColor('primary')}>{ iconLoader(icon, 12) }</CellIcon>
    <CellValue>{ value }</CellValue>
  </FirstCellWrapper>
)

FirstCell.propTypes = {
  icon: PropTypes.string,
  value: PropTypes.any,
  color: PropTypes.string
}

export default FirstCell
