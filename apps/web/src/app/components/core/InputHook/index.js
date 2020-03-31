import React from 'react'
import PropTypes from 'prop-types'

import { Container } from './styled'
import ErrorMessageComponent from 'app/components/core/ErrorMessage'

const Input = ({ className, label, hasError, inputref, errorMessage, ...restProps }) => {
  console.log(hasError, errorMessage)
  return (
    <Container className={className} hasError={hasError}>
      {label && <label>{label}</label>}
      <input type='text' {...restProps} ref={inputref} />
      {hasError &&
      <ErrorMessageComponent name={restProps.name}>
        {errorMessage}
      </ErrorMessageComponent>
      }
    </Container>
  )
}

Input.propTypes = {
  label: PropTypes.string,
  hasError: PropTypes.bool,
  className: PropTypes.string,
  inputref: PropTypes.func,
  errorMessage: PropTypes.string,
}

export default Input
