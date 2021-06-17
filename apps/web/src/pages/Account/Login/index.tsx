import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Grid } from '@material-ui/core'
import { SdkModels } from '@devopness/sdk-js'
import { useLocation } from '@reach/router'
import queryString from 'query-string'

import Cover from 'src/components/Cover'
import {
  Input,
  Label,
  Button,
  Text,
  Container,
  Alert,
} from 'src/components/Forms'

import { useAuth } from 'src/redux/auth'

import { getImageAssetURLFor } from 'src/helpers/assets'

import {
  MainContainer,
  ContainerForm,
  Link,
  ContentFlex,
  GridButtons,
  LeftButton,
  RightButton,
} from './styled'

const LOGIN_STARSHIP = getImageAssetURLFor('login_starship.gif')

interface AlertStateProps {
  success: boolean
  warning: boolean
  error: boolean
  message: string
}

const defaultInitialAlertState: AlertStateProps = {
  success: false,
  warning: false,
  error: false,
  message: '',
}

const handleGetMessage = (message: string | string[]) => {
  if (Array.isArray(message)) {
    return message.length ? message[0] : ''
  }
  return message
}

const Login = () => {
  const [displayAlert, setDisplayAlert] = useState<AlertStateProps>(
    defaultInitialAlertState
  )

  const location = useLocation()
  const searchParams = queryString.parse(location.search)

  const {
    login,
    setRequestErrors,
    errorResponse,
    loading,
    confirmSubscription,
  } = useAuth()

  const {
    register,
    handleSubmit,
    errors,
  } = useForm<SdkModels.LoginCredentials>()

  const onSubmit = (data: SdkModels.LoginCredentials) => login(data)

  const alertLogin = useMemo(() => {
    const { success, warning, error, message } = displayAlert
    const alertType =
      (success && 'success') || (warning && 'warning') || (error && 'error')

    if (alertType && Boolean(message)) {
      return <Alert type={alertType} alertDescription={message} />
    }

    return <Fragment />
  }, [displayAlert])

  const handleSetDisplayAlertSuccess = (message: string) => {
    setDisplayAlert({
      ...defaultInitialAlertState,
      success: true,
      message: message,
    })
  }

  const handleSetDisplayAlertWarning = (message: string) => {
    setDisplayAlert({
      ...defaultInitialAlertState,
      warning: true,
      message: message,
    })
  }

  const handleSetDisplayAlertError = (message: string) => {
    setDisplayAlert({
      ...defaultInitialAlertState,
      error: true,
      message: message,
    })
  }

  const unmountComponent = () => {
    setDisplayAlert(defaultInitialAlertState)
  }

  useEffect(() => {
    if (errorResponse) {
      const message = errorResponse?.message
      handleSetDisplayAlertError(message)
      setRequestErrors(null)
    }
  }, [errorResponse])

  useEffect(() => {
    if (confirmSubscription.success) {
      const message = confirmSubscription.success?.message
      handleSetDisplayAlertSuccess(message)
    }

    if (confirmSubscription.error) {
      const message = confirmSubscription.error?.message
      handleSetDisplayAlertError(message)
    }
  }, [confirmSubscription.success, confirmSubscription.error])

  useEffect(() => {
    if (searchParams.registration_completed) {
      const message = 'Successfully sign up! You can login now :)'
      handleSetDisplayAlertSuccess(message)
    }

    if (searchParams.send_password_reset_link) {
      const message = handleGetMessage(searchParams.send_password_reset_link)
      handleSetDisplayAlertWarning(message)
    }

    if (searchParams.password_reseted) {
      const message = handleGetMessage(searchParams.password_reseted)
      handleSetDisplayAlertSuccess(message)
    }

    return unmountComponent
  }, [])

  return (
    <MainContainer>
      <Grid container spacing={0}>
        <Grid item lg={4} md={4} xs={12} sm={12}>
          <Cover backgroundColor="primary" logo="white">
            <img src={LOGIN_STARSHIP} className="starship" alt="" />
          </Cover>
        </Grid>
        <Grid item lg={8} md={8} xs={12} sm={12}>
          <ContainerForm>
            <Container>
              {alertLogin}

              <form onSubmit={handleSubmit(onSubmit)}>
                <Text title="Sign in to Devopness" />
                <Label value="Email Address" />
                <Input
                  type="email"
                  tabIndex={1}
                  name="email"
                  autoComplete="email"
                  placeholder="your@mail.com"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <ContentFlex>
                  <Label value="Password" />
                  <Link
                    className="translate"
                    to="/forgot-password/"
                    tabIndex={4}
                  >
                    Forgot password?
                  </Link>
                </ContentFlex>
                <Input
                  type="password"
                  autoComplete="off"
                  style={{ display: 'none' }}
                />
                <Input
                  tabIndex={2}
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="+8 characters"
                  error={errors?.password}
                  inputref={register({ required: true })}
                />
                <GridButtons>
                  <RightButton>
                    <Button
                      type="submit"
                      loading={loading.authKey}
                      disabled={loading.authKey}
                      tabIndex={3}
                    >
                      Sign in
                    </Button>
                  </RightButton>
                  <LeftButton>
                    <Link className="translate" to="/signup/" tabIndex={5}>
                      Create an account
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

export default Login
