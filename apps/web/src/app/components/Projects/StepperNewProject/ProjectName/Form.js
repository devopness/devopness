import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useForm } from 'react-hook-form'

import { useProjects } from 'app/redux/projects'
import Input from 'app/components/core/InputHook'

import { Button, FormDisplay } from '../styled'

const Form = (props) => {
  const { register, handleSubmit, errors } = useForm()
  const { upsertProject, changeCurrentProject, openedProject } = useProjects()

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
  console.log(errors)
  return (
    <FormDisplay className={props.className}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          name='name'
          label='Project Name'
          placeholder='Your project'
          variant='outlined'
          errorMessage={errors && errors.name && errors.name.message}
          hasError={Boolean(errors && errors.name)}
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
}

export default Form
