import React from 'react'
import PropTypes from 'prop-types'

import { ErrorMessage } from './styled'

const ErrorMessageComponent = ({ name, error, className }) => (

  <ErrorMessage className={`translate ${className}`}>
    {
      error.message.length > 0 ? error.message : 'Field is required!'
    }
  </ErrorMessage>
)

ErrorMessageComponent.propTypes = {
  name: PropTypes.string,
  error: PropTypes.object,
  className: PropTypes.string
}

export default ErrorMessageComponent
