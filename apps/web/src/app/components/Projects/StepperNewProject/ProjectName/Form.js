import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useForm } from 'react-hook-form'

import { useProjects } from 'app/redux/projects'
import Input from 'app/components/core/InputHook'
import { useFormError } from 'app/hooks/useFormError'

import { Button, FormDisplay } from '../styled'

const Form = (props) => {
  const { register, handleSubmit, errors, setError } = useForm()
  const { upsertProject, changeCurrentProject, openedProject, setRequestErrors } = useProjects()
  const resetProjectError = () => setRequestErrors(null)
  useFormError(props.errorResponse, setError, resetProjectError)

  const addData = newData => {
    changeCurrentProject({
      ...newData,
      logo_image: null,
      logo_url: null,
    })
    upsertProject({ ...newData })
  }

  const onSubmit = (values) => {
    addData(values)
  }

  useEffect(() => {
    openedProject && openedProject.isNameValid && props.nextStep()
  }, [openedProject])

  return (
    <FormDisplay className={props.className}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          name='name'
          label='Project Name'
          error={errors?.name}
          placeholder='Your project'
          variant='outlined'
          inputref={register({ required: true })}
        />

        <Button fullWidth type='submit'>
          Next
        </Button>
      </form>
    </FormDisplay>
  )
}

Form.propTypes = {
  nextStep: PropTypes.func.isRequired,
  className: PropTypes.string,
  errorResponse: PropTypes.object,
}

export default Form
