import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'
import { Container } from './styled'

const Textarea = ({ className, label, error, inputref, ...restProps }) => (
  <Container className={className} hasError={Boolean(error)}>
    {label && <label>{label}</label>}

    <textarea ref={inputref} {...restProps} />
    {Boolean(error) &&
      <ErrorMessageComponent error={error} name={restProps.name} />
    }
  </Container>
)

Textarea.propTypes = {
  label: PropTypes.string,
  hasError: PropTypes.bool,
  className: PropTypes.string,
  inputref: PropTypes.func,
  error: PropTypes.object,
}

export default Textarea
