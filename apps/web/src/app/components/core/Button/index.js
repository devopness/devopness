import React from 'react'
import PropTypes from 'prop-types'

import ContainedButton from './ContainedButton'
import TextButton from './TextButton'
import OutlinedButton from './OutlinedButton'
import IconButton from './IconButton'
import Borderless from './Borderless'

const variants = {
  contained: ContainedButton,
  outlined: OutlinedButton,
  text: TextButton,
  icon: IconButton,
  borderless: Borderless,
}

const Button = ({ icon, variant, children, ...restProps }) => {
  const SelectedButton = variants[variant] || variants.contained

  return (
    <SelectedButton {...restProps}>
      {icon}
      {children}
    </SelectedButton>
  )
}

Button.propTypes = {
  icon: PropTypes.node,
  children: PropTypes.oneOfType([
    PropTypes.string.isRequired,
    PropTypes.object.isRequired,
    PropTypes.node,
  ]).isRequired,
  variant: PropTypes.oneOf(Object.keys(variants)),
}

Button.defaultProps = {
  variant: 'contained'
}

export default Button
