import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useForm } from 'react-hook-form'
import { useProjects } from 'app/redux/projects'
import { useNotifications } from 'app/hooks/notification'
import { useFormError } from 'app/hooks/useFormError'

import {
  Input,
  Label
} from '../../../../../components/Forms'

import {
  Button,
  FormDisplay,
  Step,
  Image,
  NameStepItem,
  ImageContainer,
  ActionButtons,
  ProjectInitial,
  FormContainer
} from './styled'

const Form = (props) => {
  const { notifySuccess } = useNotifications()
  const [changed, setChanged] = useState(false)
  const {
    changeCurrentProject,
    openedProject,
    fetchProject,
    successResponse,
    setRequestSuccess,
    setProjectError,
  } = useProjects()

  const resetProjectError = () => setProjectError(null)

  const {
    register,
    handleSubmit,
    errors,
    setValue,
    setError,
  } = useForm()

  useFormError(props.errorResponse, setError, resetProjectError)

  const onSubmit = (values) => {
    changeCurrentProject({
      ...openedProject,
      ...values,
    })

    props.addData({ ...values })
  }

  const onChangeImage = (event) => {
    event.preventDefault()
    props.nextStep()
  }

  const onBackToProject = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/`)
  }

  useEffect(() => {
    if (successResponse) {
      notifySuccess('Name edited with sucess!')
      setRequestSuccess(null)
      fetchProject(openedProject.id)
    }
  }, [successResponse])

  useEffect(() => {
    setChanged(props.data.name !== openedProject.name)
  }, [props, openedProject.name])

  useEffect(() => {
    setValue([{ name: openedProject.name }])
  }, [openedProject])

  useEffect(() => {
    return () => {
      openedProject && openedProject.id && fetchProject(openedProject.id)
    }
  }, [])

  return (
    <Step StepItem={NameStepItem} {...props} >
      <FormDisplay className={props.className}>
        <FormContainer onSubmit={handleSubmit(onSubmit)}>
          <ImageContainer>
            <Image imagePath={openedProject.logo_url}>
              <ProjectInitial>
                {openedProject && openedProject.name && !openedProject.logo_url && openedProject.name[0]}
              </ProjectInitial>
            </Image>
          </ImageContainer>

          <Button
            type='button'
            onClick={onChangeImage}
            variant='icon'
            small
          >CHANGE LOGO
          </Button>

          <Label value='Project Name' />
          <Input
            name='name'
            type='text'
            variant='outlined'
            placeholder='Your project'
            error={errors?.name}
            defaultValue={openedProject.name}
            inputref={register({ required: true })}
            onChange={(event) => {
              setChanged(event.target.value !== openedProject.name)
              return event
            }}
          />

          <ActionButtons>
            <Button
              type='submit'
              variant='outlined'
              disabled={!changed}
            >Save Name</Button>
            <Button
              type='button'
              onClick={onBackToProject}
            >Back to Project</Button>
          </ActionButtons>
        </FormContainer>
      </FormDisplay>
    </Step>
  )
}

Form.propTypes = {
  nextStep: PropTypes.func.isRequired,
  className: PropTypes.string,
  data: PropTypes.object,
  errorResponse: PropTypes.object,
  addData: PropTypes.func,
}

export default Form
