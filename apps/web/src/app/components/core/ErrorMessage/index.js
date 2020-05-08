import React from 'react'
import PropTypes from 'prop-types'

import { ErrorMessage } from './styled'

const ErrorMessageComponent = ({ name, error }) => (

  <ErrorMessage>
    {
      error.message.length > 0 ? error.message : 'Field is required!'
    }
  </ErrorMessage>
)

ErrorMessageComponent.propTypes = {
  name: PropTypes.string,
  error: PropTypes.object,
}

export default ErrorMessageComponent
