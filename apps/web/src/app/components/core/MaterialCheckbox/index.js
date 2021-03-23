import React, { memo, createRef } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import CheckboxBase from '@material-ui/core/Checkbox'

import { getColor } from 'src/helpers/theme'

const useStyles = styles => makeStyles({
  root: {
    color: styles.color,
    '&$checked': {
      color: styles.color,
    },
  },
  checked: {
    color: styles.color,
  },
})()

const MaterialCheckbox = ({
  isChecked,
  onClick,
  stroke = false,
  disabled,
  size,
  error,
  ...restProps
}) => {
  const styles = {
    color: disabled
      ? getColor('lightPrimary')
      : getColor(!error ? 'primary' : 'failed50'),
  }

  const classes = useStyles(styles)

  const checkboxRef = createRef()

  return (
    <CheckboxBase
      ref={checkboxRef}
      size={size}
      classes={{
        root: classes.root,
        checked: classes.checked,
      }}
      checked={isChecked}
      onChange={onClick}
      indeterminate={stroke && isChecked}
      disabled={disabled}
      {...restProps}
    />
  )
}

MaterialCheckbox.defaultProps = {
  isChecked: false,
  onClick: () => {},
  disabled: false,
  size: 'medium',
}

MaterialCheckbox.propTypes = {
  isChecked: PropTypes.bool,
  onClick: PropTypes.func,
  stroke: PropTypes.bool,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium']),
  error: PropTypes.any,
}

export default memo(MaterialCheckbox)
