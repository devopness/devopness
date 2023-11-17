import React from 'react'

import type { FormControlLabelProps } from '@material-ui/core'
import { Radio } from '@material-ui/core'

import { RadioItem } from './style'

type ItemProps = {
  value: string
  label: string
  error?: boolean
} & Omit<FormControlLabelProps, 'control'>
function Item({ label, value, disabled, error }: ItemProps) {

  return (
    <RadioItem
      data-testid="radio-item"
      value={value}
      control={<Radio />}
      label={label}
      disabled={disabled}
      error={Boolean(error)}
    />
  )
}

export { Item }
