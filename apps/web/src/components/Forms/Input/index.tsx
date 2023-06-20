import React, { memo, InputHTMLAttributes, HTMLInputTypeAttribute } from 'react'

import { Label, LabelProps } from '../'
import ErrorMessageComponent from '../../ErrorMessage'
import { Container, InputText } from './styled'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: any
  type: HTMLInputTypeAttribute
  removeArrows?: boolean
  error?: any
  inputref?: any
  label?: LabelProps
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
}

const Input = (props: InputProps) => {
  return (
    <Container>
      {props.label && <Label {...props.label} />}
      <InputText
        className="translate"
        ref={props.inputref}
        hasError={Boolean(props.error)}
        {...props}
      />
      {Boolean(props.error) && <ErrorMessageComponent error={props.error} />}
    </Container>
  )
}

export default memo(Input)
