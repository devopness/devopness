import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

const Input = ({ className, label, hasError, inputref, errorMessage, ...restProps }) => (
  <div className={className}>
    {label && <label>{label}</label>}
    <input type='text' {...restProps} ref={inputref} />
    {hasError &&
    <ErrorMessageComponent name={restProps.name}>
      {errorMessage}
    </ErrorMessageComponent>
    }
  </div>
)

Input.propTypes = {
  label: PropTypes.string,
  hasError: PropTypes.object,
  className: PropTypes.string,
  inputref: PropTypes.func,
  errorMessage: PropTypes.string,
}

export default Input
