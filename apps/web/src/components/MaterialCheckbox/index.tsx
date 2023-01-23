import React, { memo, createRef } from 'react'

import CheckboxBase, { CheckboxProps } from '@material-ui/core/Checkbox'
import { makeStyles } from '@material-ui/core/styles'
import PropTypes from 'prop-types'

import { getColor } from 'src/helpers/theme'

interface CheckboxComponentProps extends CheckboxProps {
  isChecked: boolean
  stroke?: boolean
  error?: boolean | null
}

interface CheckboxComponentStyles {
  color: string
}

const useStyles = (styles: CheckboxComponentStyles) =>
  makeStyles({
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
}: CheckboxComponentProps) => {
  const styles = {
    color: disabled
      ? getColor('lightPrimary')
      : getColor(!error ? 'primary' : 'failed50'),
  }

  const classes = useStyles(styles)

  const checkboxRef = createRef()

  return (
    <CheckboxBase
      ref={checkboxRef as any}
      size={size}
      classes={{
        root: classes.root,
        checked: classes.checked,
      }}
      checked={isChecked}
      onChange={onClick as any}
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
