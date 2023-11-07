import React, { memo } from 'react'

import type { CheckboxProps } from '@material-ui/core/Checkbox'
import CheckboxBase from '@material-ui/core/Checkbox'
import { makeStyles } from '@material-ui/core/styles'
import PropTypes from 'prop-types'

import { getColor } from 'src/helpers/theme'

interface CheckboxComponentProps extends CheckboxProps {
  isChecked: boolean
  stroke?: boolean
  error?: boolean | null
  controlled?: boolean
}

interface CheckboxComponentStyles {
  color: string
  background: string
  hover: string
}

const useStyles = (styles: CheckboxComponentStyles) =>
  makeStyles({
    root: {
      color: styles.color,
      '&$checked': {
        color: styles.color,
        '&:hover': {
          backgroundColor: styles.hover,
        },
      },
      '&:hover': {
        backgroundColor: styles.hover,
      },
      '&:not($checked) .MuiIconButton-label:after': {
        content: '""',
        height: 15,
        width: 15,
        position: 'absolute',
        backgroundColor: styles.background,
        zIndex: -1,
      },
    },

    checked: {
      color: styles.color,
    },
  })()

function MaterialCheckbox({
  isChecked,
  onClick,
  stroke = false,
  disabled,
  size,
  error,
  controlled = true,
  ...restProps
}: CheckboxComponentProps) {
  const styles = {
    color: disabled
      ? getColor('lightPrimary')
      : getColor(!error ? 'primary' : 'failed50'),
    background: error ? getColor('lightError') : 'transparent',
    hover: error ? '' : getColor('grayBackground'),
  }

  const classes = useStyles(styles)

  if (!controlled)
    return (
      <CheckboxBase
        classes={{
          root: classes.root,
          checked: classes.checked,
        }}
        ref={restProps.innerRef}
        {...restProps}
      />
    )

  return (
    <CheckboxBase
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
  size: PropTypes.oneOf([
    'small',
    'medium',
  ]),
  error: PropTypes.any,
}

export default memo(MaterialCheckbox)
