import React from 'react'

import type { FormControlLabelProps } from '@material-ui/core'
import { FormControlLabel } from '@material-ui/core'
import { styled } from '@mui/material/styles'

import { getColor } from 'src/helpers/theme'

const handleDisabledErrorColorSelected = (props: RadioItemProps) => {
  const isDisabled = props.disabled
  const isError = props.error

  if (isDisabled) {
    return getColor('tailwind.gray.250')
  }

  if (isError) {
    return getColor('tailwind.red.500')
  }

  return getColor('tailwind.purple.500')
}

const handleDisabledErrorColorUnselected = (props: RadioItemProps) => {
  const isDisabled = props.disabled
  const isError = props.error

  if (isDisabled) {
    return getColor('tailwind.gray.250')
  }

  if (isError) {
    return getColor('tailwind.red.500')
  }

  return getColor('tailwind.gray.450')
}

type RadioItemProps = {
  error: boolean
} & FormControlLabelProps
const RadioItem = styled((props: RadioItemProps) => (
  <FormControlLabel {...props} />
))`
  & .MuiButtonBase-root {
    color: ${(props) => handleDisabledErrorColorUnselected(props)};
  }

  & .MuiFormControlLabel-label {
    color: ${(props) =>
      props.error
        ? getColor('tailwind.red.500')
        : getColor('tailwind.blue.800')};
    font-family: Roboto;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;

    margin-left: 6px;
  }

  & .Mui-checked {
    color: ${(props) => handleDisabledErrorColorSelected(props)};
  }

  & .Mui-disabled {
    opacity: 0.7;
  }

  & .MuiIconButton-colorSecondary:hover {
    background-color: ${(props) =>
      props.error
        ? getColor('tailwind.red.100')
        : getColor('tailwind.purple.100')};
  }
`

export { RadioItem }
