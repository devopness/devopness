import type { CSSProperties } from 'react'

import { FormLabel, RadioGroup } from '@material-ui/core'
import { styled } from '@mui/material/styles'

import { getColor } from 'src/helpers/theme'

const Label = styled(FormLabel)`
  color: ${() => getColor('tailwind.blue.800')};
  font-family: Roboto;
  font-size: 13px;
  font-style: normal;
  line-height: 120%;

  // This is workaround for MUI Bug, more info in this issue https://github.com/mui/material-ui/issues/32132
  &.Mui-focused {
    color: ${() => getColor('tailwind.blue.800')};
  }

  &.Mui-error {
    color: ${() => getColor('tailwind.red.500')};
  }
`

type GroupProps = {
  direction: CSSProperties['flexDirection']
}
const Group = styled(RadioGroup)`
  display: flex;
  flex-direction: ${(props: GroupProps) => props.direction};
`

export { Label, Group }
