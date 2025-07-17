import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import 'animate.css/animate.min.css'

import type { SdkModels } from '@devopness/sdk-js'
import { Grid } from '@material-ui/core'

import {
  MainContainer,
  ContainerForm,
  GridButtons,
  RightButton,
  LeftButton,
} from './styled'
import Cover from 'src/components/Cover'
import { FormCheckbox } from 'src/components/FormCheckbox'
import { Input, Label, Button, Text, Container } from 'src/components/Forms'
import { Alert, iconLoader } from '@devopness/ui-react'
import Link from 'src/components/Link'
import { Analytics } from 'src/helpers/Analytics'
import { getAssetURLFor } from 'src/helpers/assets'
import useFormError from 'src/hooks/useFormError'
import { useAuth } from 'src/redux/auth'

const GIF_SIGN_UP = getAssetURLFor('images/signup_devopness_original-min.gif')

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

function SignUp() {
  const [
    displayAlert,
    setDisplayAlert,
  ] = useState<AlertStateProps>(defaultInitialAlertState)
  const [
    registeredEmail,
    setRegisteredEmail,
  ] = useState<string>('')
  const checkboxRef = React.useRef({ checked: false })

  const { register, handleSubmit, errors, setError, getValues, clearErrors } =
    useForm<
      SdkModels.UserCreate & {
        checkbox: string
      }
    >()

  const {
    loading,
    signupDone,
    errorResponse,
    signUp,
    setSignupDone,
    resetErrors,
  } = useAuth()

  const onSubmitValid = (data: SdkModels.UserCreate) => {
    Analytics.trackActionEvent('Form Submitted', { page_title: document.title })

    // TODO: terms acceptance should be handle by API/web app
    // when verifying a user account. Here we temporarily handle
    // this as part of the signup process, but this is not recommended
    // as the creation of a user can be done by a third-party,
    // automation, IaC tools, etc, and the only moment where the
    // actual user will be able to opt in to our terms is when
    // verifying his e-mail address. `POST /users/account/verify`
    // https://staging-api-docs.devopness.com/#tag/Users/operation/verifyUser
    // must be refactored to validate a `has_accepted_terms`
    // and be the one responsible to handle the validation
    // message to be displayed here.
    if (!checkboxRef.current.checked) {
      setError('checkbox', {
        type: 'manual',
        message: 'You need to accept our terms',
      })
    } else {
      signUp(data)
      setRegisteredEmail(data.email)
    }
  }

  const onSubmitInvalid = () => {
    if (checkboxRef.current.checked) {
      clearErrors('checkbox')
      signUp(getValues())
      setRegisteredEmail(getValues().email)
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

    return <Fragment />
  }, [
    displayAlert.warning,
    displayAlert.error,
    displayAlert.message,
  ])

  const fieldList: string[] = Object.keys(getValues())
  useFormError(errorResponse, setError, fieldList)

  const willUnmountComponent = () => {
    setDisplayAlert({
      warning: false,
      error: false,
      message: '',
    })
    setSignupDone(false)
  }

  useEffect(() => {
    if (signupDone) {
      setDisplayAlert({
        ...defaultInitialAlertState,
        warning: true,
        message: `An email has been sent to ${registeredEmail} with further instructions.`,
      })
      Analytics.trackActionEvent('Inactive User Created', {
        email: registeredEmail,
      })
      setRegisteredEmail('')
    }
  }, [
    signupDone,
  ])

  useEffect(() => {
    if (errorResponse?.message) {
      const errorMessage = errorResponse?.message || 'An error occurred!'
      setDisplayAlert({
        ...defaultInitialAlertState,
        error: true,
        message: errorMessage,
      })
      Analytics.trackActionEvent('Form Error', {
        page_title: document.title,
        step_name: 'Sign Up',
        error_message: errorMessage,
      })
      resetErrors()
    }
  }, [
    errorResponse?.message,
  ])

  useEffect(() => willUnmountComponent, [])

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
          <Cover logo="colored">
            <img src={GIF_SIGN_UP} />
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

              <form onSubmit={handleSubmit(onSubmitValid, onSubmitInvalid)}>
                <Text title="Sign up to Devopness" />
                <Label value="Email address" />
                <Input
                  name="email"
                  type="email"
                  icon={iconLoader('email')}
                  placeholder="Enter your email address"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <FormCheckbox
                  content={[
                    { text: 'I agree to the ' },
                    {
                      text: 'Terms of Service',
                      link: process.env.DEVOPNESS_URL_TERMS_OF_SERVICE,
                      isExternalUrl: true,
                    },
                    { text: ' and ' },
                    {
                      text: 'Privacy Policy',
                      link: process.env.DEVOPNESS_URL_PRIVACY_POLICY,
                      isExternalUrl: true,
                    },
                  ]}
                  ref={checkboxRef}
                  error={errors?.checkbox?.message}
                />
                <GridButtons>
                  <RightButton>
                    <Button
                      type="submit"
                      disabled={loading.authKey}
                    >
                      Sign Up
                    </Button>
                  </RightButton>
                  <LeftButton>
                    <Link
                      isExternalUrl={false}
                      fontWeight="bold"
                      className="translate"
                      to="/signin/"
                    >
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
