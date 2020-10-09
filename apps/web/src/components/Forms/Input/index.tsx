import React, { InputHTMLAttributes } from 'react'

import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import {
  Container,
  InputText,
} from './styled'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  type: string;
  removeArrows?: boolean;
  disabled: boolean;
  error?: object | null;
  inputref?: any;
}

const Input = (props: InputProps) => {
  return (
    <Container>
      <InputText
        ref={props.inputref}
        hasError={Boolean(props.error)}
        {...props}
      />
      {Boolean(props.error) && <ErrorMessageComponent error={props.error} name={props.name} />}
    </Container>
  )
}

Input.defaultProps = {
  disabled: false
}

export default Input
