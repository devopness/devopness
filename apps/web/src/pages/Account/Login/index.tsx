import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Grid } from '@material-ui/core'
import { SdkModels } from '@devopness/sdk-js'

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
  Link,
  ContentFlex,
  GridButtons,
  LeftButton,
  RightButton,
} from './styled'

import { useAuth } from '../../../redux/auth'

import { getImageAssetURLFor } from '../../../helpers/assets'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'

const LOGIN_STARSHIP = getImageAssetURLFor('login_starship.gif')

const Login: React.FC = (): JSX.Element => {
  const [displayAlertErrors, setDisplayAlertErrors] = useState<
    Record<string, any>
  >()
  const location = useLocation()
  const searchParams = parse(location.search)

  let {
    login,
    setRequestErrors,
    errorResponse,
    resetPassword,
    loading,
    confirmSubscription,
  } = useAuth()

  const {
    register,
    handleSubmit,
    errors,
  } = useForm<SdkModels.LoginCredentials>()

  const onSubmit = (data: SdkModels.LoginCredentials) => login(data)

  const handleDisplayAlert = (alertErrors: any) => {
    if (alertErrors) {
      const alertMessage =
        alertErrors?.success?.message || alertErrors?.error?.message
      const alertType = alertErrors?.success?.message ? 'success' : 'error'

      return <Alert type={alertType} alertDescription={alertMessage} />
    }
  }

  useEffect(() => {
    if (searchParams.registration_completed) {
      setDisplayAlertErrors({
        success: {
          message: 'Successfully sign up! You can login now :)',
        },
      })
    }
    if (searchParams.send_password_reset_link) {
      setDisplayAlertErrors({
        success: {
          message: searchParams.send_password_reset_link,
        },
      })
    }
    if (searchParams.password_reseted) {
      setDisplayAlertErrors({
        success: {
          message: searchParams.password_reseted,
        },
      })
    }
  }, [])

  useEffect(() => {
    if (errorResponse) {
      setDisplayAlertErrors({ error: errorResponse })
      setRequestErrors(null)
    }
  }, [errorResponse])

  useEffect(() => {
    if (confirmSubscription.success || confirmSubscription.error) {
      setDisplayAlertErrors(confirmSubscription)
    }
  }, [
    resetPassword.success,
    resetPassword.error,
    confirmSubscription.success,
    confirmSubscription.error,
  ])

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
              {handleDisplayAlert(displayAlertErrors)}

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
