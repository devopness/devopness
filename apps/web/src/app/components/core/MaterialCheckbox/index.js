import React from 'react'
import PropTypes from 'prop-types'
import CheckboxBase from '@material-ui/core/Checkbox'

const MaterialCheckbox = ({ isChecked, onClick, stroke }) => {
  return (
    <CheckboxBase
      style={{ color: '#786efd' }}
      checked={isChecked}
      onChange={onClick}
      indeterminate={stroke && isChecked}
    />
  )
}

MaterialCheckbox.propTypes = {
  isChecked: PropTypes.bool,
  onClick: PropTypes.func,
  stroke: PropTypes.bool
}

export default MaterialCheckbox
