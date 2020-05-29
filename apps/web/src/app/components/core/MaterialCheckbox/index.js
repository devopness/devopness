import React from 'react'
import PropTypes from 'prop-types'
import CheckboxBase from '@material-ui/core/Checkbox'

const MaterialCheckbox = ({ isChecked, onClick, stroke, disabled }) => {
  return (
    <CheckboxBase
      style={{ color: disabled ? '#786efd75' : '#786efd' }}
      checked={isChecked}
      onChange={onClick}
      indeterminate={stroke && isChecked}
      disabled={disabled}
    />
  )
}

MaterialCheckbox.propTypes = {
  isChecked: PropTypes.bool,
  onClick: PropTypes.func,
  stroke: PropTypes.bool,
  disabled: PropTypes.bool
}

export default MaterialCheckbox
