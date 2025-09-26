import type { TextareaHTMLAttributes } from 'react'
import React from 'react'

import type { LabelProps } from '@devopness/ui-react'
import { Label, ErrorMessage } from '@devopness/ui-react'

import { Container, StyledTextarea } from './styled'

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id?: string
  type?: string
  name?: string
  readOnly?: boolean
  disabled?: boolean
  className?: string
  inputref?: React.RefObject<HTMLInputElement> | any
  error?: Record<string, any> | any
  placeholder?: string
  noResize?: boolean
  variant?: string
  ref?: any
  labelProps?: LabelProps
}

function TextArea(props: TextAreaProps): JSX.Element {
  return (
    <Container className={props.className}>
      {!!props.labelProps && <Label {...props.labelProps} />}
      <StyledTextarea
        type="text"
        hasError={Boolean(props.error)}
        ref={props.inputref}
        {...props}
      />
      {Boolean(props.error) && <ErrorMessage error={props.error} />}
    </Container>
  )
}

export default TextArea
