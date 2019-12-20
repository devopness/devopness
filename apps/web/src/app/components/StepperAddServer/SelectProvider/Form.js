import React from 'react'
import get from 'lodash/get'
import pick from 'lodash/pick'
import { withFormik } from 'formik'

import { useWrappers } from 'app/helpers/redux'
import Input from 'app/components/core/Input'
import Select from 'app/components/core/Select'

import {
  isSubmitDisabled,
  defaultFormikProps,
  hasError,
} from 'app/helpers/forms'
import {
  validationSchema,
  formFields,
  providers,
  options,
} from './constants'
import { Button, FormContainer } from '../styled'

const DATA_KEY = 'credentials'

const mapPropsToValues = ({ data }) =>
  pick({
    ...formFields,
    ...data[DATA_KEY],
  }, Object.keys(formFields))

const onSubmit = (values, { props }) => {
  props.addData({
    [DATA_KEY]: values
  })
  props.nextStep()
}

const Form = (props) => {
  const {
    values,
    handleSubmit,
    setFieldValue,
    className,
  } = props
  const extraFields = (
    values.provider &&
    get(providers, values.provider.value)
  )
  return (
    <FormContainer className={className}>
      <form onSubmit={handleSubmit}>
        <Select
          label='What is your provider?'
          name='provider'
          value={values.provider}
          onChange={value => setFieldValue('provider', value)}
          hasError={hasError(props, 'provider')}
          options={options}
        />

        {extraFields && extraFields
          .map(input => (
            <Input
              key={input.name}
              {...input}
              hasError={hasError(props, input.name)}
            />
          ))
        }

        <Button type='submit' disabled={isSubmitDisabled(props)}>
          Next
        </Button>
      </form>
    </FormContainer>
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
