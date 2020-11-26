import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Grid } from '@material-ui/core'
import { navigate } from '@reach/router'

import { useAuth } from '../../../app/redux/auth'
import { useFormError } from '../../../app/hooks/useFormError'

import Cover from '../../../components/Cover'

import {
  Input,
  Label,
  Button,
  Text,
  Container,
  Alert,
} from '../../../components/Forms'

import {
  MainContainer,
  ContainerForm,
  GridButtons,
  LeftButton,
  RightButton,
} from './styled'

import loginStarship from 'assets/images/login_starship.gif'

interface FormInputs {
  email: string;
};

const ForgotPassword = (): JSX.Element => {
  const {
    register,
    errors,
    handleSubmit,
    setError,
    clearErrors
  } = useForm<FormInputs>()

  const {
    sendPasswordResetLink,
    passwordResetLink,
    resetPasswordResetLinkError,
  } = useAuth()

  let { success, error, loading } = passwordResetLink

  const onSubmit = (data: FormInputs) => {
    sendPasswordResetLink(data.email)
    //navigate('/login/')
  }

  useFormError(error, setError, resetPasswordResetLinkError, false)

  const [displayAlertErrors, setDisplayAlertErrors] = useState<Record<string, any>>()

  const handleDisplayAlert = (alertErrors: any) => {
    if (alertErrors) {
      const alertMessage = (alertErrors?.success?.message || alertErrors?.error?.message)
      const alertType = (alertErrors?.success?.message ? 'success' : 'error')

      return (<Alert type={alertType} alertDescription={alertMessage} />)
    }
  }

  useEffect(() => {
    if (passwordResetLink.success || passwordResetLink.error) {
      setDisplayAlertErrors(passwordResetLink)
    }
  }, [passwordResetLink])

  useEffect(() => {
    return () => clearErrors(['email'])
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
            {handleDisplayAlert(displayAlertErrors)}
            <form onSubmit={
              handleSubmit((data) => {
                onSubmit(data)
              })
            }
            >
              <Text
                title='Forgot your password?'
                subTitle=' Enter your email address to receive instructions on how retrieve your account password.'
              />
              <Label
                value='Email Address'
                help
                helpValue='Your must have access to this email address to retrieve your password.'
              />
              <Input
                name='email'
                type='email'
                autoComplete='email'
                placeholder='your@mail.com'
                error={errors?.email}
                inputref={register({ required: true })}
              />
              <GridButtons>
                <RightButton>
                  <Button
                    type='submit'
                    loading={loading}
                    disabled={loading}
                  >Send recovery link</Button>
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

export default ForgotPassword
