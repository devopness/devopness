import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { Container } from './styled'

const Input = ({ className, label, inputref, error, ...restProps }) => {
  return (
    <Container className={className} hasError={Boolean(error)}>
      {label && <label>{label}</label>}
      <input type='text' {...restProps} ref={inputref} />
      {Boolean(error) &&
      <ErrorMessageComponent error={error} name={restProps.name} />
      }
    </Container>
  )
}

Input.propTypes = {
  label: PropTypes.string,
  className: PropTypes.string,
  inputref: PropTypes.func,
  error: PropTypes.object,
}

export default Input
