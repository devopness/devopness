import React from 'react'
import PropTypes from 'prop-types'
import clsx from 'clsx'
import { makeStyles } from '@material-ui/core/styles'
import CheckboxBase from '@material-ui/core/Checkbox'

import { getColor } from 'app/helpers/theme'

const useStyles = styles => makeStyles({
  root: {
    backgroundColor: 'transparent',
    '&:hover': {
      backgroundColor: 'transparent',
    }
  },
  checkedIcon: {
    color: styles.color,
    '&:hover': {
      backgroundColor: 'transparent',
    }
  }
})()

const MaterialCheckbox = ({ isChecked, onClick, stroke, disabled, size, error, ...restProps }) => {
  const styles = {
    color: disabled
      ? getColor('lightPrimary')
      : getColor(!error ? 'primary' : 'failed50')
  }

  const classes = useStyles(styles)

  return (
    <CheckboxBase
      size={size}
      color={styles.color}
      className={
        clsx(classes.root, classes.checkedIcon)
      }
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
  stroke: false,
  disabled: false,
  size: 'medium'
}

MaterialCheckbox.propTypes = {
  isChecked: PropTypes.bool,
  onClick: PropTypes.func,
  stroke: PropTypes.bool,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium']),
  error: PropTypes.any
}

export default MaterialCheckbox
