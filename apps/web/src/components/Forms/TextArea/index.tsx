'use client'

import type { TextareaHTMLAttributes } from 'react'
import React from 'react'
import type { LabelProps } from '@devopness/ui-react'
import ErrorMessage from 'src/app/_components/ErrorMessage'
import Label from 'src/app/_components/Label'

import { Container, StyledTextarea } from './styled'

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id?: string
  type?: string
  name?: string
  readOnly?: boolean
  disabled?: boolean
  className?: string
  inputref?: React.Ref<HTMLTextAreaElement> | any
  error?: Record<string, any> | any
  placeholder?: string
  noResize?: boolean
  variant?: string
  ref?: any
  labelProps?: LabelProps
}

function TextArea(props: TextAreaProps): JSX.Element {
  const {
    className,
    labelProps,
    inputref,
    error,
    noResize,
    ref: passedRef,
    ...rest
  } = props as any

  return (
    <Container className={className}>
      {!!labelProps && <Label {...labelProps} />}
      <StyledTextarea
        type="text"
        $hasError={Boolean(error)}
        $noResize={noResize}
        ref={inputref ?? passedRef}
        {...rest}
      />
      {Boolean(error) && <ErrorMessage error={error} />}
    </Container>
  )
}

export default TextArea
