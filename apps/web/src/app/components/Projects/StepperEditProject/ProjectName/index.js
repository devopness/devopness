import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useForm } from 'react-hook-form'
import { useProjects } from 'app/redux/projects'
import { useNotifications } from 'app/hooks/notification'
import { useFormError } from 'app/hooks/useFormError'

import Input from 'app/components/core/InputHook'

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
    upsertProject,
    changeCurrentProject,
    openedProject,
    fetchProject,
    successResponse,
    setRequestSuccess,
    setRequestErrors,
  } = useProjects()

  const resetProjectErrors = () => { setRequestErrors(null) }

  const {
    register,
    handleSubmit,
    errors,
    setValue,
    setError,
  } = useForm()

  useFormError(props.errorResponse, setError, resetProjectErrors)

  const addData = newData => {
    changeCurrentProject({
      ...openedProject,
      ...newData,
    })
    upsertProject({ ...openedProject, ...newData })
  }

  const onChangeImage = () => {
    event.preventDefault()
    props.nextStep()
  }

  const onSave = (values) => {
    addData(values)
    fetchProject(openedProject.id)
  }

  const onBackToProject = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/`)
  }

  useEffect(() => {
    if (successResponse) {
      notifySuccess('Name edited with sucess!')
      setRequestSuccess(null)
    }
  }, [successResponse])

  useEffect(() => {
    return () => {
      openedProject && openedProject.id && fetchProject(openedProject.id)
    }
  }, [])

  useEffect(() => {
    setChanged(props.data.name !== openedProject.name)
  }, [props, openedProject.name])

  useEffect(() => {
    setValue([{ name: openedProject.name }])
  }, [openedProject])

  return (
    <Step StepItem={NameStepItem} {...props} >
      <FormDisplay className={props.className}>
        <FormContainer onSubmit={handleSubmit(onSave)}>
          <ImageContainer>

            <Image imagePath={openedProject.logo_url}>
              <ProjectInitial>
                {openedProject && openedProject.name && !openedProject.logo_url && openedProject.name[0]}
              </ProjectInitial>
            </Image>
          </ImageContainer>

          <Button
            variant='icon'
            onClick={onChangeImage}
            small
          >
            CHANGE LOGO
          </Button>

          <Input
            name='name'
            label='Project Name'
            error={errors?.name}
            placeholder='Your project'
            defaultValue={openedProject.name}
            variant='outlined'
            inputref={register({ required: true })}
            onChange={(event) => {
              setChanged(event.target.value !== openedProject.name)
            }}
          />
          <ActionButtons>
            {
              changed
                ? (<Button
                  type='submit'
                  variant='outlined'
                >
                  Save Name
                </Button>)
                : (
                  <Button
                    type='submit'
                    variant='outlined'
                    disabled
                  >
                    Save Name
                  </Button>
                )
            }
            <Button
              onClick={onBackToProject} >
              Back to Project
            </Button>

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
}

export default Form
