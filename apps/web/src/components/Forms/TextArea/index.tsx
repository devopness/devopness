import React from 'react'

import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import {
  Container,
  StyledTextarea,
} from './styled'

interface TextAreaProps {
  id?: string;
  type?: string;
  name?: string;
  readOnly?: boolean;
  disabled?: boolean;
  className?: string;
  inputref?: React.RefObject<HTMLInputElement> | any;
  error?: Record<string, any> | any;
  placeholder?: string;
  noResize?: boolean;
  variant?: string;
}

const TextArea = (props: TextAreaProps): JSX.Element => {
  return (
    <Container className={props?.className}>
      <StyledTextarea
        type='text'
        hasError={Boolean(props?.error)}
        ref={props?.inputref}
        {...props}
      />
      {Boolean(props?.error) && <ErrorMessageComponent error={props?.error} name={props?.name} />}
    </Container>
  )
}

export default TextArea
