import React from 'react'

import { Container, InputText } from './styled'
import ErrorMessageComponent from 'src/components/ErrorMessage'
import { Label } from 'src/components/Forms'
import type { LabelProps } from 'src/components/Forms'
import { typedMemo } from 'src/utils/type-guards'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  ref?: any
  type: React.HTMLInputTypeAttribute
  removeArrows?: boolean
  error?: React.ComponentPropsWithoutRef<typeof ErrorMessageComponent>['error']
  inputref?: any
  label?: LabelProps
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  /**
   * Props passed directly to input HTML element
   *
   * @override props, e.g: inputProps.type overrides props.type
   *
   * <Input type="text" inputProps={{type: 'number'}} /> // input type is number
   */
  inputProps?: React.InputHTMLAttributes<HTMLInputElement> & {
    ref?: React.Ref<HTMLInputElement>
  }
}

function Input(props: InputProps) {
  return (
    <Container>
      {props.label && <Label {...props.label} />}
      <InputText
        className="translate"
        ref={props.inputref}
        hasError={Boolean(props.error)}
        {...props}
        {...props.inputProps}
      />
      {Boolean(props.error) && <ErrorMessageComponent error={props.error} />}
    </Container>
  )
}

const memoizedInput = typedMemo(Input)

export { memoizedInput as Input }
export type { InputProps }
export default memoizedInput
