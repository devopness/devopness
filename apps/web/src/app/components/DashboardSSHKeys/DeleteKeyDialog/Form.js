import React from 'react'
import PropTypes from 'prop-types'
import { withFormik } from 'formik'
import * as Yup from 'yup'
import { useWrappers } from 'app/helpers/redux'

import {
  hasError,
  isSubmitDisabled,
  REQUIRED,
} from 'app/helpers/forms'

import Button from 'app/components/core/Button'
import Input from 'app/components/core/Input'

import { FormBody } from './styled'

const Form = (props) => {
  const {
    handleClose,
    onDeleteKey,
  } = props

  const onSubmit = ev => {
    ev.preventDefault()
    onDeleteKey()
  }

  return (
    <form onSubmit={onSubmit}>
      <FormBody>
        <Input
          className='input'
          name='delete'
          hasError={hasError(props, 'delete')}
          label='Type DELETE to confirm'
        />

        <Button variant='text' type='button' className='cancelButton' onClick={handleClose}>
          Cancel
        </Button>

        <Button type='submit' disabled={isSubmitDisabled(props)}>
          Delete
        </Button>
      </FormBody>
    </form>
  )
}

Form.propTypes = {
  onDeleteKey: PropTypes.func,
  handleClose: PropTypes.func,
}

const validationSchema = Yup.object()
  .shape({
    delete: Yup.string()
      .oneOf(['DELETE'], 'The field text is incorrect!')
      .required(REQUIRED),
  })

export default useWrappers(
  withFormik({ validationSchema }),
)(Form)
