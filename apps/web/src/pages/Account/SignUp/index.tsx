import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { Grid } from '@material-ui/core'
import { useForm } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'
import 'animate.css/animate.min.css'

import {
  Input,
  Label,
  Button,
  Text,
  Container,
  Alert,
} from 'src/components/Forms'

import Cover from 'src/components/Cover'

import {
  MainContainer,
  Switch,
  ContainerForm,
  Link,
  GridButtons,
  RightButton,
  LeftButton,
} from './styled'

import { useAuth } from 'src/redux/auth'
import useFormError from 'src/hooks/useFormError'

import { getAssetURLFor } from 'src/helpers/assets'

const VIDEO_SIGN_UP = getAssetURLFor('images/signup_devopness.mp4')

interface AlertStateProps {
  warning: boolean
  error: boolean
  message: string
}

const defaultInitialAlertState: AlertStateProps = {
  warning: false,
  error: false,
  message: '',
}

const SignUp = () => {
  const [displayAlert, setDisplayAlert] = useState<AlertStateProps>(
    defaultInitialAlertState
  )

  const {
    register,
    handleSubmit,
    errors,
    setError,
    getValues,
    reset,
  } = useForm<SdkModels.UserCreate>()

  const {
    loading,
    signupDone,
    errorResponse,
    signUp,
    setSignupDone,
    resetErrors,
  } = useAuth()

  const { warning, error, message } = displayAlert

  const alertSignUp = useMemo(() => {
    const alertType = (warning && 'warning') || (error && 'error')

    if (alertType) {
      return <Alert type={alertType} alertDescription={message} />
    }

    return <Fragment />
  }, [warning, error, message])

  const fieldList: string[] = Object.keys(getValues())
  useFormError(errorResponse, setError, fieldList)

  const onSubmit = (data: SdkModels.UserCreate) => signUp(data)

  const clearForm = () => reset()

  const clearSignupDone = () => setSignupDone(false)

  useEffect(() => {
    if (signupDone) {
      setDisplayAlert({
        ...defaultInitialAlertState,
        warning: true,
        message: 'Please check your email for further instructions.',
      })
      clearSignupDone()
      clearForm()
    }
  }, [signupDone])

  useEffect(() => {
    if (errorResponse?.message) {
      setDisplayAlert({
        ...defaultInitialAlertState,
        error: true,
        message: errorResponse?.message || 'An error occurred!',
      })
      clearSignupDone()
      resetErrors()
    }
  }, [errorResponse?.message])

  useEffect(() => {
    return function unmountComponent() {
      setDisplayAlert(defaultInitialAlertState)
      clearSignupDone()
      clearForm()
    }
  }, [setDisplayAlert])

  return (
    <MainContainer>
      <Grid container spacing={0}>
        <Grid item lg={4} md={4} xs={12} sm={12}>
          <Cover logo="colored">
            <Switch>
              <video autoPlay loop muted>
                <source src={VIDEO_SIGN_UP} type="video/mp4" />
              </video>
            </Switch>
          </Cover>
        </Grid>
        <Grid item lg={8} md={8} xs={12} sm={12}>
          <ContainerForm>
            <Container>
              {alertSignUp}

              <form onSubmit={handleSubmit(onSubmit)}>
                <Text title="Sign up to Devopness" />

                <Label value="Email Address" />
                <Input
                  name="email"
                  type="email"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <GridButtons>
                  <RightButton>
                    <Button
                      type="submit"
                      loading={loading.authKey}
                      disabled={loading.authKey}
                    >
                      Sign Up
                    </Button>
                  </RightButton>
                  <LeftButton>
                    <Link className="translate" to="/signin/">
                      Sign in instead
                    </Link>
                  </LeftButton>
                </GridButtons>
              </form>
            </Container>
          </ContainerForm>
        </Grid>
      </Grid>
    </MainContainer>
  )
}

export default SignUp
