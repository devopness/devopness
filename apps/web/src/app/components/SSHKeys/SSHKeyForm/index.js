import React from 'react'
import PropTypes from 'prop-types'
import * as Yup from 'yup'
import { withFormik } from 'formik'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useSSHKeys } from 'app/redux/ssh-keys'

import Button from 'app/components/core/Button'
import Textarea from 'app/components/core/Textarea'
import Input from 'app/components/core/Input'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  PurpleText,
  ControlContainer,
} from './styled'

import {
  propsToValues,
  hasError,
  REQUIRED,
  AT_LEAST_100,
} from 'app/helpers/forms'
import { useWrappers } from 'app/helpers/redux'

const Form = (props) => {
  const { openedProject } = useProjects()

  const { resetForm, values, isSubmitting } = props
  const { addSSHKeys } = useSSHKeys()

  const onSubmit = ev => {
    ev.preventDefault()
    onSetData(values)
    resetForm()
    navigate(`/projects/${openedProject.id}/ssh-keys/`)
  }

  const onSetData = (value) => {
    addSSHKeys(value)
  }

  return (
    <FormLayout>
      <Header>New SSH Key</Header>
      <SubText>
        Create a new <PurpleText>ssh-key</PurpleText> to be added in your servers!.
      </SubText>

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

        <ControlContainer>
          <Button type='submit' disable={isSubmitting}>
            Add key
          </Button>
        </ControlContainer>

      </form>
    </FormLayout>
  )
}

Form.propTypes = {
  values: PropTypes.object,
  isSubmitting: PropTypes.bool,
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
