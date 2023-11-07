import React from 'react'

import type { FormControlLabelProps } from '@material-ui/core'
import { FormControlLabel } from '@material-ui/core'
import { styled } from '@mui/material/styles'

import { getColor } from 'src/helpers/theme'

const RadioItem = styled((props: FormControlLabelProps) => (
  <FormControlLabel {...props} />
))`
  & .MuiFormControlLabel-label {
    color: #2e364e;
    font-family: Roboto;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  & .MuiRadio-colorSecondary.Mui-checked {
    color: ${(props) => (props.disabled ? '#9198a5' : getColor('primary'))};
  }

  & .Mui-disabled {
    opacity: 0.7;
  }
`

export { RadioItem }
