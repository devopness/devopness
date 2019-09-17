import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

import Button from 'app/components/core/Button'
import Textarea from 'app/components/core/Textarea'
import Input from 'app/components/core/Input'
import { getPropsColor, getFont } from 'app/helpers/theme'

const Form = ({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  isSubmitting,
  className,
  onSetData,
}) => {
  const onSubmit = ev => {
    ev.preventDefault()
    // eslint-disable-next-line no-debugger
    debugger
    onSetData(values)
  }

  return (
    <div className={className}>
      <form onSubmit={onSubmit}>
        <Input
          name='name'
          label='SSH key name'
          placeholder='Ex: MacBook'
        />

        <Textarea
          label='Public Key SSH'
          placeholder='Add your public key'
          name='SSHKey'
          rows='10'
        />

        <Button type='submit' disable={isSubmitting}>
          Add key
        </Button>
      </form>
    </div>
  )
}

Form.propTypes = {
  values: PropTypes.object,
  errors: PropTypes.object,
  touched: PropTypes.object,
  handleChange: PropTypes.func,
  handleBlur: PropTypes.func,
  isSubmitting: PropTypes.bool,
  className: PropTypes.string,
  onSetData: PropTypes.func,
}

export default styled(Form)`
  position: relative;
  width: 100%;

  & button {
    margin-top: 20px;
    float: right
  }

  label {
    margin: 10px 0;
    font-weight: bold;
    font-size: 1rem;
    padding: 10px 0;
    color: ${getPropsColor('secondary')};
    font-family: ${getFont('robotoDefault')};
  }
`
