import React, { memo, InputHTMLAttributes } from 'react'

import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import {
  Container,
  InputText,
} from './styled'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  type: string;
  removeArrows?: boolean;
  disabled?: boolean;
  error?: object | null;
  inputref?: any;
  publicStyle?: {
    fontStyleValue?: string;
    fontStylePlaceholder?: string;
  };
}

const Input = (props: InputProps) => {
  return (
    <Container>
      <InputText
        className='translate'
        ref={props.inputref}
        hasError={Boolean(props.error)}
        {...props}
      />
      {
        Boolean(props.error) &&
        <ErrorMessageComponent error={props.error} name={props.name} />
      }
    </Container>
  )
}

export default memo(Input)
