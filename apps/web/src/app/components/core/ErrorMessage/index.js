import React from 'react'
import PropTypes from 'prop-types'
import { ErrorMessage } from './styled'

const getErrorMessage = (error) => {
  if (error) {
    if (Object.keys(error).includes('type')) {
      if (error.type === 'required') {
        return 'This field is required!'
      }
    }
    if (Object.keys(error).includes('message')) {
      return error.message || null
    } else if (Object.keys(error).includes('errors')) {
      const hasPropertyMessage = Object.keys(error.errors).includes('message')
      if (hasPropertyMessage) {
        return error.errors.message
      }
    }
  }
  return null
}

const ErrorMessageComponent = ({ error, className }) => (
  <ErrorMessage className={`translate ${className || ''}`}>
    {getErrorMessage(error)}
  </ErrorMessage>
)

ErrorMessageComponent.propTypes = {
  error: PropTypes.object,
  className: PropTypes.string
}

export default ErrorMessageComponent
