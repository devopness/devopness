import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { Grid } from '@material-ui/core'
import { iconLoader } from '@devopness/ui-react'
import { useLocation } from '@reach/router'
import queryString from 'query-string'

import {
  MainContainer,
  ContainerForm,
  ContentFlex,
  GridButtons,
  LeftButton,
  RightButton,
} from './styled'
import Cover from 'src/components/Cover'
import { Input, Label, Button, Text, Container } from 'src/components/Forms'
import { Alert } from '@devopness/ui-react'
import Link from 'src/components/Link'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useAuth } from 'src/redux/auth'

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

const handleGetMessage = (message: string | (string | null)[]) => {
  if (Array.isArray(message)) {
    return message.length ? message[0] : ''
  }
  return message
}

function Login() {
  const [
    displayAlert,
    setDisplayAlert,
  ] = useState<AlertStateProps>(defaultInitialAlertState)

  const location = useLocation()
  const searchParams = queryString.parse(location.search)

  const { login, setRequestErrors, errorResponse, loading } = useAuth()

  const { register, handleSubmit, errors } = useForm<SdkModels.UserLogin>()

  const onSubmit = (data: SdkModels.UserLogin) => {
    login(data)
  }

  const feedbackAlert = useMemo(() => {
    const { success, warning, error, message } = displayAlert
    const activeAlert = success || warning || error
    const alertType =
      (success && 'success') || (warning && 'warning') || (error && 'error')

    if (activeAlert && alertType) {
      return (
        <Alert
          type={alertType}
          alertDescription={message}
        />
      )
    }

    return <Fragment />
  }, [
    displayAlert.message,
    displayAlert.success,
    displayAlert.warning,
    displayAlert.error,
  ])

  const handleSetDisplayAlertWarning = (message: string | null) => {
    setDisplayAlert({
      ...defaultInitialAlertState,
      warning: true,
      message: message!,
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
      Analytics.trackActionEvent('Form Error', {
        page_title: document.title,
        step_name: 'Sign In',
        error_message: message,
      })
      handleSetDisplayAlertError(message)
      setRequestErrors(null)
    }
  }, [
    errorResponse,
  ])

  useEffect(() => {
    if (searchParams.send_password_reset_link) {
      const message = handleGetMessage(searchParams.send_password_reset_link)
      handleSetDisplayAlertWarning(message)
    }
    return unmountComponent
  }, [])

  return (
    <MainContainer>
      <Grid
        container
        spacing={0}
      >
        <Grid
          item
          lg={4}
          md={4}
          xs={12}
          sm={12}
        >
          <Cover
            backgroundColor="purple.800"
            logo="white"
          >
            <img
              src={LOGIN_STARSHIP}
              className="starship"
              alt=""
            />
          </Cover>
        </Grid>
        <Grid
          item
          lg={8}
          md={8}
          xs={12}
          sm={12}
        >
          <ContainerForm>
            <Container>
              {feedbackAlert}

              <form onSubmit={handleSubmit(onSubmit)}>
                <Text title="Sign in to Devopness" />
                <Label value="Email address" />
                <Input
                  type="email"
                  icon={iconLoader('email')}
                  tabIndex={1}
                  name="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <ContentFlex>
                  <Label value="Password" />
                  <Link
                    isExternalUrl={false}
                    style={{ paddingBottom: 10 }}
                    fontWeight={'bold'}
                    className="translate"
                    to="/forgot-password/"
                    tabIndex={4}
                  >
                    Forgot your password?
                  </Link>
                </ContentFlex>
                <Input
                  tabIndex={2}
                  name="password"
                  type="password"
                  icon={iconLoader('lock')}
                  autoComplete="current-password"
                  placeholder="Enter your password"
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
                    <Link
                      isExternalUrl={false}
                      fontWeight={'bold'}
                      style={{ paddingBottom: 10 }}
                      className="translate"
                      to="/signup/"
                      tabIndex={5}
                    >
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
