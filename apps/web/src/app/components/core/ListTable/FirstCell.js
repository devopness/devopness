import React from 'react'
import PropTypes from 'prop-types'

import { CellWrapper, CellIcon, CellValue } from './styled'
import iconLoader from '../../../../helpers/iconLoader'
import { getColor } from 'app/helpers/theme'

const FirstCell = ({ icon, value, color }) => (
  <CellWrapper>
    <CellIcon color={color || getColor('transparent')}>{iconLoader(icon, 12)}</CellIcon>
    <CellValue isFirst>{value}</CellValue>
  </CellWrapper>
)

FirstCell.propTypes = {
  icon: PropTypes.string,
  value: PropTypes.any,
  color: PropTypes.string
}

export default FirstCell
