import React from 'react'

import { ErrorMessage } from './styled'

interface ErrorMessageProps {
  error: object
  className?: string
}

const ErrorMessageComponent = (props: ErrorMessageProps) => {
  const getErrorMessage = (error: any) => {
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
  return (
    <ErrorMessage
      className={`translate ${props.className}`}
      data-testid="error-message"
    >
      {getErrorMessage(props.error)}
    </ErrorMessage>
  )
}

export default ErrorMessageComponent
