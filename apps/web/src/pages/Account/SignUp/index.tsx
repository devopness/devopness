import React, { useEffect, useState } from 'react'
import { Grid } from '@material-ui/core'
import { useForm } from 'react-hook-form'
import { redirectTo } from '@reach/router'
import 'animate.css/animate.min.css'
import { SdkModels } from '@devopness/sdk-js'

import {
  Input,
  Label,
  Button,
  Text,
  Container,
  Alert,
} from '../../../components/Forms'

import Cover from '../../../components/Cover'

import {
  MainContainer,
  Switch,
  ContainerForm,
  Link,
  GridButtons,
  RightButton,
  LeftButton,
} from './styled'

import { useAuth } from '../../../redux/auth'
import useFormError from '../../../hooks/useFormError'

import { getAssetURLFor } from '../../../helpers/assets'

const VIDEO_SIGN_UP = getAssetURLFor('images/signup_devopness.mp4')

const SignUp: React.FC = (): JSX.Element => {
  const [displayAlertErrors, setDisplayAlertErrors] = useState<
    Record<string, any>
  >()

  const { register, handleSubmit, errors, setError, getValues } = useForm<
    SdkModels.UserCreate
  >()

  const {
    errorResponse,
    signUp,
    signupDone,
    setSignupDone,
    setRequestErrors,
    resetErrors,
    loading,
  } = useAuth()

  const onSubmit = (data: SdkModels.UserCreate) => signUp(data)

  const handleDisplayAlert = (alertErrors: any) => {
    if (alertErrors) {
      const alertMessage =
        alertErrors?.success?.message || alertErrors?.error?.message
      const alertType = alertErrors?.success?.message ? 'success' : 'error'

      return <Alert type={alertType} alertDescription={alertMessage} />
    }
  }

  if (signupDone) {
    setSignupDone(false)
    redirectTo('/login/?registration_completed=true')
  }

  const fieldList: string[] = Object.keys(getValues())
  useFormError(errorResponse, setError, fieldList, resetErrors)

  useEffect(() => {
    if (errorResponse) {
      setDisplayAlertErrors({ error: errorResponse })
      setRequestErrors(null)
    }
  }, [errorResponse])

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
              {handleDisplayAlert(displayAlertErrors)}

              <form
                onSubmit={handleSubmit((data) => {
                  onSubmit(data)
                })}
              >
                <Text title="Sign up to Devopness" subTitle="" />
                <Label value="Email Address" />
                <Input
                  name="email"
                  type="email"
                  placeholder="your@mail.com"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <Label value="Password" />
                <Input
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
                    >
                      Sign Up
                    </Button>
                  </RightButton>
                  <LeftButton>
                    <Link className="translate" to="/login/">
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
