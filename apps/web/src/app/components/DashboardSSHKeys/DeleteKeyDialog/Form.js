import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

import Button from 'app/components/core/Button'

import Input from 'app/components/core/Input'

const Form = ({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
  isSubmitting,
  onDeleteKey,
  handleClose,
  className,
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <div className={className}>
        <Input
          className='input'
          name='delete'
          hasError={Boolean(errors.delete)}
          label='Type DELETE to confirm'
        />

        <Button variant='text' className='cancelButton' onClick={handleClose}>
          Cancel
        </Button>

        <Button type='submit' disable={isSubmitting}>
          Delete
        </Button>
      </div>
    </form>
  )
}

Form.propTypes = {
  values: PropTypes.object,
  errors: PropTypes.object,
  touched: PropTypes.object,
  handleChange: PropTypes.func,
  handleBlur: PropTypes.func,
  handleSubmit: PropTypes.func,
  handleClose: PropTypes.func,
  onDeleteKey: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool,
  className: PropTypes.string,
}

export default styled(Form)`
  margin-top: 30px;
  text-align: center;

  & .input {
    margin-bottom: 30px;
    > label {
      font-size: 18px;
      font-weight: bold;
    }
  }

  & .cancelButton {
    margin-right: 30px;
  }
`
