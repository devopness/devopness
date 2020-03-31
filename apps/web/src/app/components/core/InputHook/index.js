import React from 'react'
import PropTypes from 'prop-types'
import get from 'lodash/get'

import { defaultErrorMessages } from 'app/helpers/forms'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { Container } from './styled'

const Input = ({ className, label, inputref, error, ...restProps }) => (
  <Container className={className} hasError={Boolean(error)}>
    {label && <label>{label}</label>}
    <input type='text' {...restProps} ref={inputref} />
    {Boolean(error) &&
      <ErrorMessageComponent name={restProps.name}>
        {get(defaultErrorMessages, error.type, '')}
      </ErrorMessageComponent>
    }
  </Container>
)

Input.propTypes = {
  label: PropTypes.string,
  className: PropTypes.string,
  inputref: PropTypes.func,
  error: PropTypes.object,
}

export default Input
