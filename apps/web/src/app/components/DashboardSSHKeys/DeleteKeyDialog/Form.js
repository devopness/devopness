import React from 'react'
import PropTypes from 'prop-types'
import { withFormik } from 'formik'
import * as Yup from 'yup'
import { useWrappers } from 'app/helpers/redux'

import {
  hasError,
  isSubmitDisabled,
  propsToValues,
  REQUIRED,
} from 'app/helpers/forms'

import { FormBody, Input, Button, CancelButton } from './styled'

const Form = (props) => {
  const {
    values,
    handleClose,
    onDeleteKey,
  } = props

  const onSubmit = ev => {
    ev.preventDefault()
    onDeleteKey()
  }
  const isDisabled = (
    !values.delete ||
    values.delete !== 'DELETE' ||
    isSubmitDisabled(props)
  )

  return (
    <form onSubmit={onSubmit}>
      <FormBody>
        <Input
          className='input'
          name='delete'
          hasError={hasError(props, 'delete')}
          label='Type DELETE to confirm'
        />

        <CancelButton
          variant='outlined'
          type='button'
          onClick={handleClose}
        >
          Cancel
        </CancelButton>

        <Button
          type='submit'
          disabled={isDisabled}
        >
          Delete
        </Button>
      </FormBody>
    </form>
  )
}

Form.propTypes = {
  onDeleteKey: PropTypes.func,
  handleClose: PropTypes.func,
  values: PropTypes.object,
}

const validationSchema = Yup.object()
  .shape({
    delete: Yup.string()
      .oneOf(['DELETE'], 'The field text is incorrect!')
      .required(REQUIRED),
  })

const mapPropsToValues = propsToValues
  .fromInitialState({
    delete: '',
  })

export default useWrappers(
  withFormik({
    validationSchema,
    mapPropsToValues,
  }),
)(Form)
