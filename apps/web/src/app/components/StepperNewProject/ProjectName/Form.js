import React, { useEffect } from 'react'
import pick from 'lodash/pick'
import { withFormik } from 'formik'

import Input from 'app/components/core/Input'

import { useWrappers } from 'app/helpers/redux'
import {
  isSubmitDisabled,
  defaultFormikProps,
} from 'app/helpers/forms'

import { validationSchema, formFields } from './constants'
import { Button, FormDisplay } from '../styled'

const DATA_KEY = 'name'

const mapPropsToValues = ({ data }) =>
  pick({
    ...formFields,
    ...data[DATA_KEY],
  }, Object.keys(formFields))

const onSubmit = async (values, { props }) => {
  props.addData(values)
}

const Form = (props) => {
  const { handleSubmit, className } = props

  useEffect(() => {
    props.data.isNameValid &&
    props.nextStep()
  }, [props.data.isNameValid])

  return (
    <FormDisplay className={className}>
      <form onSubmit={handleSubmit}>
        <Input
          name='name'
          label='Project Name'
          placeholder='Your project'
          hasError={props.errorResponse}
        />

        <Button fullWidth type='submit' disabled={isSubmitDisabled(props)}>
          Next
        </Button>
      </form>
    </FormDisplay>
  )
}

Form.propTypes = {
  ...defaultFormikProps,
}

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    handleSubmit: onSubmit,
    validationSchema,
    mapPropsToValues,
  })
)(Form)
