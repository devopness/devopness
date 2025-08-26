import type { TextareaHTMLAttributes } from 'react'
import React from 'react'

import type { LabelProps } from '@devopness/ui-react'
import { Label } from '@devopness/ui-react'

import ErrorMessageComponent from '../../ErrorMessage'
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
  label?: LabelProps
}

function TextArea(props: TextAreaProps): JSX.Element {
  return (
    <Container className={props.className}>
      {!!props.label && <Label {...props.label} />}
      <StyledTextarea
        type="text"
        hasError={Boolean(props.error)}
        ref={props.inputref}
        {...props}
      />
      {Boolean(props.error) && <ErrorMessageComponent error={props.error} />}
    </Container>
  )
}

export default TextArea
