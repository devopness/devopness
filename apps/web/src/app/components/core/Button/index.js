import React from 'react'
import PropTypes from 'prop-types'

import Contained from './Contained'
import Text from './Text'
import Outlined from './Outlined'
import Icon from './Icon'
import Borderless from './Borderless'

const variants = {
  contained: Contained,
  outlined: Outlined,
  text: Text,
  icon: Icon,
  borderless: Borderless,
}

const Button = ({ icon, variant, children, ...restProps }) => {
  const SelectedButton = variants[variant] || variants.contained

  return (
    <SelectedButton {...restProps}>
      {icon}
      <span className='translate'>
        {children}
      </span>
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
  variant: 'contained',
}

export default Button
