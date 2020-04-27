import React from 'react'
import PropTypes from 'prop-types'

import { BaseButton } from './styled'

const types = {
  boderless: 'borderless',
  outlined: 'outlined'
}

const Button = (props) => (
  <BaseButton color={props.color} type={props.type} disabled={props.disabled}>
    { props.children }
  </BaseButton>
)

Button.propTypes = {
  children: PropTypes.string.isRequired,
  type: PropTypes.oneOf(Object.keys(types)),
  color: PropTypes.string,
  disabled: PropTypes.bool
}

export default Button
