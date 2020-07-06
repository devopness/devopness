import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'
import {
  Container,
  InputText,
} from './styled'

const Input = ({ className, inputref, error, ...restProps }) => {
  return (
    <Container className={className}>
      <InputText type='text' {...restProps} ref={inputref} hasError={Boolean(error)} />
      {Boolean(error) && <ErrorMessageComponent error={error} name={restProps.name} />}
    </Container>
  )
}

Input.propTypes = {
  className: PropTypes.string,
  inputref: PropTypes.func,
  error: PropTypes.object,
}

export default Input
