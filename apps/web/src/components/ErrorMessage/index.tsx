import React from 'react'

import { ErrorMessage } from './styled'
import { isDefined, typedMemo } from 'src/utils/type-guards'

interface ErrorMessageProps {
  /** Renders the following error formats, by first match:
   *
   * 1. { type: 'required' }
   *
   * 2. { message: string  }
   *
   * 3. { errors: { message: string } } [1]
   *
   * [1] API Error response
   */
  error?:
    | { type: 'required' | Omit<string, 'required'> }
    | { message: string }
    | { errors: { message: string } }
    | Record<string, any>
    | null
  className?: string
}

function handleErrorMessage(error: ErrorMessageProps['error']) {
  if (!isDefined(error)) return null

  if ('type' in error) {
    if (error.type === 'required') {
      return 'This field is required!'
    }
  }

  if ('message' in error) {
    return error.message ?? null
  }

  if ('errors' in error) {
    return error.errors.message ?? null
  }

  return null
}

const ERROR_MESSAGE_TEST_ID = 'error-message'
function ErrorMessageComponentWithoutMemo({
  error,
  className,
}: ErrorMessageProps) {
  const errorMessage = handleErrorMessage(error)

  return (
    <ErrorMessage
      className={`translate ${className}`}
      data-testid={ERROR_MESSAGE_TEST_ID}
    >
      {errorMessage}
    </ErrorMessage>
  )
}

const ErrorMessageComponent = typedMemo(ErrorMessageComponentWithoutMemo)
export default ErrorMessageComponent
export { ERROR_MESSAGE_TEST_ID, ErrorMessageComponent }
