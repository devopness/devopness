import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useForm } from 'react-hook-form'

import { useProjects } from 'app/redux/projects'
import {
  Input,
  Label
} from '../../../../../components/Forms'
import { useFormError } from 'app/hooks/useFormError'

import { Button, FormDisplay } from '../styled'

const Form = ({ errorResponse, nextStep, className, addData }) => {
  const { register, handleSubmit, errors, setError } = useForm()
  const { changeCurrentProject, openedProject, setProjectError } = useProjects()
  const resetProjectError = () => setProjectError(null)

  useFormError(errorResponse, setError, resetProjectError)

  const onSubmit = (newData) => {
    changeCurrentProject({
      ...newData,
      logo_image: null,
      logo_url: null,
    })

    addData({ ...newData })
  }

  useEffect(() => {
    openedProject && openedProject.isNameValid && nextStep()
  }, [openedProject])

  return (
    <FormDisplay className={className}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Label value='Project Name' />
        <Input
          name='name'
          error={errors?.name}
          placeholder='Your project'
          variant='outlined'
          inputref={register({ required: true })}
        />

        <Button fullWidth type='submit'>Next</Button>
      </form>
    </FormDisplay>
  )
}

Form.propTypes = {
  nextStep: PropTypes.func.isRequired,
  className: PropTypes.string,
  errorResponse: PropTypes.object,
  addData: PropTypes.func
}

export default Form
