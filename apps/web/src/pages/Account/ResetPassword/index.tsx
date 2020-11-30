import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Grid } from '@material-ui/core'
import { SdkModels } from '@devopness/sdk-js'

import { useAuth } from '../../../app/redux/auth'
import { useNotifications } from '../../../app/hooks/notification'
import { useFormError } from '../../../app/hooks/useFormError'

import Cover from '../../../components/Cover'

import {
  Input,
  Label,
  Button,
  Text,
  Container,
  Alert
} from '../../../components/Forms'

import {
  MainContainer,
  ContainerForm,
  GridButtons,
  LeftButton,
  RightButton,
} from './styled'

import loginStarship from 'assets/images/login_starship.gif'
import { navigate } from '@reach/router'

const ResetPassword: React.FC = (): JSX.Element => {
  const [displayAlertErrors, setDisplayAlertErrors] = useState<Record<string, any>>()

  const params = new URLSearchParams(window.location.search)

  const {
    register,
    handleSubmit,
    errors,
    setError,
    watch,
  } = useForm<SdkModels.UserPasswordReset>()

  const {
    resetUserPassword,
    resetPassword,
    resetPasswordResetLinkError
  } = useAuth()

  const { notifySuccess } = useNotifications()

  const { success, error, loading } = resetPassword

  const onSubmit = (data: SdkModels.UserPasswordReset) => {
    const resetData: SdkModels.UserPasswordReset = {
      token: params.get('token')?.replace('/', '') || '',
      email: params.get('email')?.replace('/', '') || '',
      password: data.password,
      password_confirmation: data.password_confirmation,
    }

    resetUserPassword(resetData)
  }

  useFormError(error, setError, resetPasswordResetLinkError, false)

  const handleDisplayAlert = (alertErrors?: Record<string, any>) => {
    if (alertErrors) {
      return (<Alert type='warning' alertDescription={alertErrors.message} />)
    }
  }

  useEffect(() => {
    if (success) {
      navigate(`/login/?password_reseted=${success.message}`)
    } else if (error?.errors) {
      const fieldsErrors = error?.errors

      if (fieldsErrors?.token?.length || fieldsErrors?.email?.length) {
        setDisplayAlertErrors({
          message: fieldsErrors?.token[0] || fieldsErrors?.email[0]
        })
      }
    }
  }, [success, error])

  useEffect(() => {
    if (!(params?.get('token') && params?.get('email'))) {
      navigate('/login/')
    }
  }, [])

  return (<MainContainer>
    <Grid container spacing={0}>
      <Grid item lg={4} md={4} xs={12} sm={12}>
        <Cover background='primary' logo='white'>
          <img src={loginStarship} alt='' className='starship' />
        </Cover>
      </Grid>
      <Grid item lg={8} md={8} xs={12} sm={12}>
        <ContainerForm>
          <Container>
            { handleDisplayAlert(displayAlertErrors) }

            <form onSubmit={
                handleSubmit((data) => {
                  onSubmit(data)
                })
              }
            >
              <Text
                title='Change your password'
                subTitle='Enter and confirm your new password to retrieve your access.'
              />
              <Label value='New password' />
              <Input
                name='password'
                type='password'
                placeholder='+8 characters'
                error={errors?.password}
                inputref={register({
                  required: 'You must specify a password',
                  validate: value => {
                    return value.length >= 8 || 'The password must be at least 8 characters.'
                  }
                })}
              />
              <Label value='Confirm new password' />
              <Input
                name='password_confirmation'
                type='password'
                placeholder='+8 characters'
                error={errors?.password_confirmation}
                inputref={register({
                  required: 'You must specify a password',
                  validate: value => value === watch('password') || 'The passwords do not match'
              })}
              />
              <GridButtons>
                <RightButton>
                  <Button
                    type='submit'
                    loading={loading}
                    disabled={loading}
                  >Reset password</Button>
                </RightButton>
                <LeftButton>
                  <Button
                    type='button'
                    buttonType='outlinedAuxiliary'
                    onClick={() => navigate('/login/')}
                    icon='leftArrow'
                  >
                    Back
                  </Button>
                </LeftButton>
              </GridButtons>
            </form>
          </Container>
        </ContainerForm>
      </Grid>
    </Grid>
  </MainContainer>)
}

export default ResetPassword
