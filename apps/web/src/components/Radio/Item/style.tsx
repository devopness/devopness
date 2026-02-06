import type { FormControlLabelProps } from '@mui/material/FormControlLabel'
import FormControlLabel from '@mui/material/FormControlLabel'
import { styled } from '@mui/material/styles'
import { getColor } from 'src/helpers/theme'

const handleDisabledErrorColorSelected = (props: RadioItemProps) => {
  const isDisabled = props.disabled
  const isError = props.error

  if (isDisabled) {
    return getColor('slate.300')
  }

  if (isError) {
    return getColor('red.500')
  }

  return getColor('purple.800')
}

const handleDisabledErrorColorUnselected = (props: RadioItemProps) => {
  const isDisabled = props.disabled
  const isError = props.error

  if (isDisabled) {
    return getColor('slate.300')
  }

  if (isError) {
    return getColor('red.500')
  }

  return getColor('slate.450')
}

type RadioItemProps = {
  error: boolean
} & FormControlLabelProps
const RadioItem = styled(({ error, ...props }: RadioItemProps) => (
  <FormControlLabel {...props} />
))`
  & .MuiButtonBase-root,
  & .MuiRadio-root {
    color: ${(props) => handleDisabledErrorColorUnselected(props)};
  }

  & .MuiFormControlLabel-label {
    color: ${(props) =>
      props.error ? getColor('red.500') : getColor('blue.800')};
    font-family: Roboto;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;

    margin-left: 6px;
  }

  & .MuiRadio-root.Mui-checked,
  & .Mui-checked .MuiSvgIcon-root {
    color: ${(props) => handleDisabledErrorColorSelected(props)};
  }

  & .Mui-disabled {
    opacity: 0.7;
  }

  & .MuiIconButton-root:hover,
  & .MuiRadio-root:hover {
    background-color: ${(props) =>
      props.error ? getColor('red.100') : getColor('purple.100')};
  }
`

export { RadioItem }
