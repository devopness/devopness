import React from 'react'
import PropTypes from 'prop-types'
import * as Yup from 'yup'
import { withFormik } from 'formik'

import Button from 'app/components/core/Button'
import Textarea from 'app/components/core/Textarea'
import Input from 'app/components/core/Input'

import {
  propsToValues,
  hasError,
  REQUIRED,
  AT_LEAST_100,
} from 'app/helpers/forms'
import { useWrappers } from 'app/helpers/redux'

import { FormContainer } from './styled'

const Form = (props) => {
  const { onSetData, resetForm, values, isSubmitting } = props
  const onSubmit = ev => {
    ev.preventDefault()
    onSetData(values)
    resetForm()
  }

  return (
    <FormContainer>
      <form onSubmit={onSubmit}>
        <Input
          hasError={hasError(props, 'name')}
          name='name'
          label='SSH key name'
          placeholder='Ex: MacBook'
        />

        <Textarea
          hasError={hasError(props, 'public_key')}
          label='Public Key SSH'
          placeholder='Add your public key'
          name='public_key'
          rows='10'
        />

        <Button type='submit' disable={isSubmitting}>
          Add key
        </Button>
      </form>
    </FormContainer>
  )
}

Form.propTypes = {
  values: PropTypes.object,
  isSubmitting: PropTypes.bool,
  onSetData: PropTypes.func,
  resetForm: PropTypes.func,
}

const validationSchema = Yup.object()
  .shape({
    name: Yup.string().required(REQUIRED),
    public_key: Yup.string().min(100, AT_LEAST_100).required(REQUIRED),
  })

const mapPropsToValues = propsToValues
  .fromInitialState({
    name: '',
    public_key: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    validationSchema,
    mapPropsToValues,
  }),
)(Form)
