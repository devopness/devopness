import React from 'react'

import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import {
  Container,
  InputText,
} from './styled'

interface InputProps {
  name?: string;
  type?: string;
  className?: string;
  inputref?: React.RefObject<HTMLInputElement> | any;
  error?: Record<string, any>;
  disabled?: boolean;
  defaultValue?: string;
  placeholder?: string;
  autoComplete?: string;
  onChange?: any;
  restProps?: any;
  tabIndex?: number;
}

const Input: React.FC<InputProps> = ({
  className,
  inputref,
  error,
  name,
  type,
  disabled,
  defaultValue,
  placeholder,
  onChange,
  ...restProps
}) => {
  return (
    <Container className={className}>
      <InputText
        type={type || 'text'}
        name={name}
        ref={inputref}
        hasError={Boolean(error)}
        disabled={disabled || false}
        defaultValue={defaultValue}
        placeholder={placeholder}
        onChange={onChange}
        {...restProps}
      />
      {Boolean(error) && <ErrorMessageComponent error={error} name={name} />}
    </Container>
  )
}

export default Input
