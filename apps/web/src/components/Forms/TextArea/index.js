import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'
import {
  Container,
  StyledTextarea,
} from './styled'

const TextArea = ({ className, inputref, error, ...restProps }) => {
  return (
    <Container className={className}>
      <StyledTextarea
        type='text'
        hasError={Boolean(error)}
        ref={inputref}
        {...restProps}
      />
      {Boolean(error) && <ErrorMessageComponent error={error} name={restProps.name} />}
    </Container>
  )
}

TextArea.propTypes = {
  className: PropTypes.string,
  inputref: PropTypes.func,
  error: PropTypes.object,
}

export default TextArea
