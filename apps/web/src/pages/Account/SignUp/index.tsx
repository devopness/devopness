import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import 'animate.css/animate.min.css'

import { SdkModels } from '@devopness/sdk-js'
import { Grid } from '@material-ui/core'

import {
  MainContainer,
  Switch,
  ContainerForm,
  GridButtons,
  RightButton,
  LeftButton,
  Paragraph,
  CheckboxContainer,
} from './styled'
import Cover from 'src/components/Cover'
import {
  Input,
  Label,
  Button,
  Text,
  Container,
  Alert,
} from 'src/components/Forms'
import Link from 'src/components/Link'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import { Analytics } from 'src/helpers/Analytics'
import { getAssetURLFor } from 'src/helpers/assets'
import useFormError from 'src/hooks/useFormError'
import { useAuth } from 'src/redux/auth'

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
  const [registeredEmail, setRegisteredEmail] = useState<string>('')
  const [checkboxState, setCheckboxState] = useState(false)

  const { register, handleSubmit, errors, setError, getValues } = useForm<
    SdkModels.UserCreate & {
      checkbox: Boolean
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

  const onSubmit = (data: SdkModels.UserCreate) => {
    Analytics.trackActionEvent('Sign Up Form Submitted', { email: data.email })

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
    if (!checkboxState) {
      setError('checkbox', {
        type: 'manual',
        message: 'You need to accept our terms',
      })
    } else {
      signUp(data)
      setRegisteredEmail(data.email)
    }
  }

  const feedbackAlert = useMemo(() => {
    const { warning, error, message } = displayAlert
    const alertType = (warning && 'warning') || (error && 'error')

    if (alertType) {
      return <Alert type={alertType} alertDescription={message} />
    }

    return <Fragment />
  }, [displayAlert.warning, displayAlert.error, displayAlert.message])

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
  }, [signupDone])

  useEffect(() => {
    if (errorResponse?.message) {
      const errorMessage = errorResponse?.message || 'An error occurred!'
      setDisplayAlert({
        ...defaultInitialAlertState,
        error: true,
        message: errorMessage,
      })
      Analytics.trackActionEvent('Sign Up Form Error', {
        error_message: errorMessage,
      })
      resetErrors()
    }
  }, [errorResponse?.message])

  useEffect(() => willUnmountComponent, [])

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
              {feedbackAlert}

              <form onSubmit={handleSubmit(onSubmit)}>
                <Text title="Sign up to Devopness" />
                <Label value="Email Address" />
                <Input
                  name="email"
                  type="email"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <CheckboxContainer>
                  <MaterialCheckbox
                    onClick={() => setCheckboxState(!checkboxState)}
                    isChecked={checkboxState}
                    error={!!errors.checkbox}
                    key="checkbox"
                    id="checkbox"
                    size="medium"
                    required
                  />
                  <Paragraph>
                    I agree to the
                    <Link
                      isExternalUrl={false}
                      to={process.env.TERMS_OF_SERVICE_URL}
                      target="_blank"
                    >
                      Terms of service
                    </Link>
                    and
                    <Link
                      isExternalUrl={false}
                      to={process.env.PRIVACY_POLICY_URL}
                      target="_blank"
                    >
                      Privacy policy
                    </Link>
                  </Paragraph>
                </CheckboxContainer>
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
