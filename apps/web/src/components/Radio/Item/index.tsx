import type { FormControlLabelProps } from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'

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
