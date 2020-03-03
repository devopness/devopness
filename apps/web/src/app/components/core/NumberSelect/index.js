import React from 'react'
import PropTypes from 'prop-types'
import { Field, ErrorMessage } from 'formik'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { Container } from './styled'
const NumberSelect = ({
  value,
  onChange,
  min,
  max,
  step,
  label,
  hasError,
  typing,
}) => {
  const handleChange = (event) => {
    onChange(parseInt(event.target.value))
  }
  console.log(hasError)

  const handleKeyDown = (event) => {
    if (!typing && ![38, 40, 13, 9].includes(event.keyCode)) {
      event.preventDefault()
    }
  }
  return (
    <Container>
      {label && <label>{label}</label>}
      <Field
        as='input'
        type='number'
        onChange={handleChange}
        id='quantity'
        name='quantity'
        value={value}
        min={min}
        max={max}
        step={step}
        onKeyDown={handleKeyDown}
      />

      {hasError && <ErrorMessage component={ErrorMessageComponent} name={label} />}

    </Container>
  )
}

NumberSelect.propTypes = {
  hasError: PropTypes.bool,
  typing: PropTypes.bool,
  label: PropTypes.string,
  value: PropTypes.number,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  onChange: PropTypes.func,
}

NumberSelect.defaultProps = {
  step: 1,
  typing: true,
}

export default NumberSelect
