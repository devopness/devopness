import React from 'react'
import PropTypes from 'prop-types'

import { BaseButton } from './styled'

const Button = ({ children, small, color, type, disabled, onClick, btnForm }) => (
  <BaseButton small={small} color={color} type={type} disabled={disabled} onClick={onClick} btnForm={btnForm} >
    { children }
  </BaseButton>
)

Button.propTypes = {
  children: PropTypes.any,
  small: PropTypes.bool,
  btnForm: PropTypes.bool,
  type: PropTypes.string,
  color: PropTypes.string,
  disabled: PropTypes.bool,
  onClick: PropTypes.func
}

export default Button
