import type { InputHTMLAttributes, HTMLInputTypeAttribute } from 'react'
import React, { memo } from 'react'

import type { LabelProps } from '../'
import { Label } from '../'
import ErrorMessageComponent from '../../ErrorMessage'
import { CidrBlock } from './CidrBlock'
import { Container, InputText } from './styled'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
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

function Root(props: InputProps) {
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

const Input = {
  CidrBlock,
}

export { Input }
export type { InputProps }
export default memo(Root)
