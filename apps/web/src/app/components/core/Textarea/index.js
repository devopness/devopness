import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'
import { Container } from './styled'

const Textarea = ({ className, label, hasError, errorMessage, inputref, ...restProps }) => (
  <Container className={className}>
    {label && <label>{label}</label>}

    <textarea ref={inputref} {...restProps} />
    {hasError &&
    <ErrorMessageComponent>
      {errorMessage}
    </ErrorMessageComponent>}
  </Container>
)

Textarea.propTypes = {
  label: PropTypes.string,
  hasError: PropTypes.bool,
  className: PropTypes.string,
  inputref: PropTypes.func,
  errorMessage: PropTypes.string,
}

export default Textarea
