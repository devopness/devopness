import React from 'react'
import PropTypes from 'prop-types'

import { ErrorMessage } from './styled'

const ErrorMessageComponent = ({ name, error, dataError, className }) => {
  console.log('error:', dataError.hasDataError)
  const renderMessage = () => {
    if (dataError.hasDataError) {
      return dataError.dataErrorMessage
    }

    if (error?.message?.length > 0) {
      return error?.message
    }

    return 'Field is required!'
  }

  return (
    <ErrorMessage className={`translate ${className}`}>
      {renderMessage()}
    </ErrorMessage>
  )
}

ErrorMessageComponent.defaultProps = {
  dataError: {}
}

ErrorMessageComponent.propTypes = {
  name: PropTypes.string,
  error: PropTypes.object,
  dataError: PropTypes.object,
  className: PropTypes.string
}

export default ErrorMessageComponent
