import React from 'react'
import PropTypes from 'prop-types'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { Container } from './styled'
const NumberSelect = ({
  value,
  onChange,
  min,
  max,
  step,
  label,
  error,
  typing,
  inputRef,
  ...restProps
}) => {
  const handleChange = (event) => {
    onChange(parseInt(event.target.value))
  }
  const handleKeyDown = (event) => {
    if (!typing && ![38, 40, 13, 9].includes(event.keyCode)) {
      event.preventDefault()
    }
  }
  return (
    <Container
      hasError={Boolean(error)}
    >
      {label && <label>{label}</label>}
      <input
        type='number'
        onChange={handleChange}
        value={value}
        min={min}
        max={max}
        step={step}
        onKeyDown={handleKeyDown}
        ref={inputRef}
        {...restProps}
      />

      {Boolean(error) &&
        <ErrorMessageComponent error={error} name={restProps.name} />
      }

    </Container>
  )
}

NumberSelect.propTypes = {
  error: PropTypes.object,
  typing: PropTypes.bool,
  label: PropTypes.string,
  value: PropTypes.number,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  onChange: PropTypes.func,
  inputRef: PropTypes.func,
}

NumberSelect.defaultProps = {
  step: 1,
  typing: true,
}

export default NumberSelect
