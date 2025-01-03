import React, { useEffect, useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { Grid } from '@material-ui/core'
import { navigate, useLocation } from '@reach/router'
import queryString from 'query-string'

import {
  MainContainer,
  ContainerForm,
  GridButtons,
  RightButton,
} from './styled'
import Cover from 'src/components/Cover'
import { Input, Label, Button, Text, Container } from 'src/components/Forms'
import { Alert } from '@devopness/ui-react'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import { useAuth } from 'src/redux/auth'

interface FormProps {
  name: string
  password: string
}

interface AlertStateProps {
  warning: boolean
  error: boolean
  message: string
}

const LOGIN_STARSHIP = getImageAssetURLFor('login_starship.gif')

const defaultInitialAlertState: AlertStateProps = {
  warning: false,
  error: false,
  message: '',
}

function AccessCredentials() {
  const [
    isLoading,
    setIsLoading,
  ] = useState<boolean>(false)
  const [
    isDisableForm,
    setIsDisableForm,
  ] = useState<boolean>(true)
  const [
    displayAlert,
    setDisplayAlert,
  ] = useState<AlertStateProps>(defaultInitialAlertState)

  const [
    credentialsLogin,
    setCredentialsLogin,
  ] = useState<SdkModels.UserLogin>({
    email: '',
    password: '',
  })

  const {
    // LOGIN
    login,
    setRequestErrors,
    errorResponse,
    activeUserAccount,
    activateUserAccount,
    resetActivateUserAccountData,
    isLogged,
    logout,
  } = useAuth()

  const { notifySuccess } = useNotifications()

  const location = useLocation()
  const searchParams = queryString.parse(location.search)

  const { register, handleSubmit, setValue, formState, getValues, setError } =
    useForm<FormProps>()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(activeUserAccount.error, setError, fieldList)

  const handleDisableForm = (disable = false) => {
    setIsLoading(disable)
    setIsDisableForm(disable)
  }

  const onSubmit = (formData: FormProps) => {
    const { email, token } = searchParams

    const userVerify: SdkModels.UserVerify = {
      name: formData.name,
      password: formData.password,
      email: email as string,
      token: token as string,
    }

    Analytics.trackActionEvent('Form Submitted', {
      page_title: document.title,
    })

    activateUserAccount({
      userVerify,
      isLogged,
      callbackSuccess: () => isLogged && logout({ redirect: false }),
    })
    setCredentialsLogin({
      email: userVerify.email,
      password: userVerify.password,
    })
    handleDisableForm(true)
  }

  const handleFormDefaultValues = () => {
    const { email, token, name } = searchParams

    if (name && email && token) {
      setValue('name', name)
      handleDisableForm(false)
    }
  }

  const feedbackAlert = useMemo(() => {
    const { warning, error, message } = displayAlert
    const alertType = (warning && 'warning') || (error && 'error')

    if (alertType) {
      return (
        <Alert
          type={alertType}
          alertDescription={message}
        />
      )
    }

    return <React.Fragment />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    displayAlert.warning,
    displayAlert.error,
    displayAlert.message,
  ])

  useEffect(() => {
    if (activeUserAccount?.error) {
      const errorMessage =
        activeUserAccount?.error?.message || 'An error occurred!'
      setDisplayAlert({
        ...defaultInitialAlertState,
        error: true,
        message: errorMessage,
      })
      Analytics.trackActionEvent('Form Error', {
        page_title: document.title,
        step_name: 'Verify Access Credentials',
        error_message: errorMessage,
      })
      handleDisableForm(false)
      resetActivateUserAccountData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    activeUserAccount?.error,
  ])

  useEffect(() => {
    if (errorResponse) {
      const message = errorResponse?.message

      setDisplayAlert({
        ...defaultInitialAlertState,
        error: true,
        message: message,
      })
      Analytics.trackActionEvent('Form Error', {
        page_title: document.title,
        step_name: 'Verify Access Credentials',
        error_message: message,
      })
      setRequestErrors(null)
      handleDisableForm(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    errorResponse,
  ])

  useEffect(() => {
    if (activeUserAccount.success) {
      handleDisableForm(false)
      notifySuccess(activeUserAccount.success)

      !isLogged && login(credentialsLogin)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    activeUserAccount.success,
  ])

  useEffect(() => {
    if (!isLogged && activeUserAccount.success) {
      login(credentialsLogin)
    }
    if (isLogged && activeUserAccount.success) {
      const { from_invitation } = searchParams

      const userSource =
        from_invitation === 'true' ? 'from_invitation' : 'from_webapp'

      Analytics.trackActionEvent('User Activated', {
        source: userSource,
        email: credentialsLogin.email,
      })

      navigate(
        from_invitation === 'true' ? '/profile/teams/invitations' : '/projects'
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isLogged,
  ])

  useEffect(() => {
    handleFormDefaultValues()
    return () => {
      resetActivateUserAccountData()
      setDisplayAlert({
        warning: false,
        error: false,
        message: '',
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
                <Text
                  title="Verify your access credentials"
                  subTitle="Confirm the username and define a password to your credential access to Devopness."
                />

                <Label value="Username" />
                <Input
                  type="name"
                  tabIndex={1}
                  name="name"
                  error={formState.errors?.name}
                  inputref={register({ required: true })}
                  readOnly={isDisableForm}
                />

                <Label value="Password" />
                <Input
                  tabIndex={2}
                  name="password"
                  type="password"
                  autoComplete="off"
                  error={formState.errors?.password}
                  inputref={register({ required: true })}
                  readOnly={isDisableForm}
                />

                <GridButtons>
                  <RightButton>
                    <Button
                      type="submit"
                      tabIndex={3}
                      disabled={isDisableForm}
                      loading={isLoading}
                    >
                      CONFIRM
                    </Button>
                  </RightButton>
                </GridButtons>
              </form>
            </Container>
          </ContainerForm>
        </Grid>
      </Grid>
    </MainContainer>
  )
}

export default AccessCredentials
