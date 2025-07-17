import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { Grid } from '@material-ui/core'
import { navigate } from '@reach/router'
import { iconLoader } from '@devopness/ui-react'

import Cover from '../../../components/Cover'
import {
  Input,
  Label,
  Button,
  Text,
  Container,
} from '../../../components/Forms'
import { getImageAssetURLFor } from '../../../helpers/assets'
import useFormError from '../../../hooks/useFormError'
import { useAuth } from '../../../redux/auth'
import {
  MainContainer,
  ContainerForm,
  GridButtons,
  LeftButton,
  RightButton,
} from './styled'

const LOGIN_STARSHIP = getImageAssetURLFor('login_starship.gif')

interface FormInputs {
  email: string
}

const ForgotPassword = (): JSX.Element => {
  const { register, errors, handleSubmit, setError, clearErrors, getValues } =
    useForm<FormInputs>()

  const {
    sendPasswordResetLink,
    passwordResetLink,
    resetPasswordResetLinkError,
  } = useAuth()

  const { success, error, loading } = passwordResetLink
  const [
    finish,
    setFinish,
  ] = useState(false)

  const onSubmit = (data: FormInputs) => {
    sendPasswordResetLink(data.email)
    setFinish(true)
  }

  useEffect(() => {
    if (success && finish === true && loading === false) {
      setFinish(false)
      navigate(`/signin/?send_password_reset_link=${success.message}`)
    }
  }, [
    success,
    finish,
  ])

  const fieldList: string[] = Object.keys(getValues())
  useFormError(error, setError, fieldList, resetPasswordResetLinkError)

  useEffect(() => {
    return () =>
      clearErrors([
        'email',
      ])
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
              alt=""
              className="starship"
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
              <form
                onSubmit={handleSubmit((data) => {
                  onSubmit(data)
                })}
              >
                <Text
                  title="Forgot your password?"
                  subTitle=" Enter your email address to receive instructions on how retrieve your account password."
                />
                <Label
                  value="Email address"
                  helpValue="Your must have access to this email address to retrieve your password."
                />
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  icon={iconLoader('email')}
                  placeholder="Enter your email address"
                  error={errors?.email}
                  inputref={register({ required: true })}
                />
                <GridButtons>
                  <RightButton>
                    <Button
                      type="submit"
                      loading={loading}
                      disabled={loading}
                    >
                      Send recovery link
                    </Button>
                  </RightButton>
                  <LeftButton>
                    <Button
                      type="button"
                      buttonType="outlinedAuxiliary"
                      onClick={() => navigate('/signin/')}
                      icon="arrowLeft"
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
    </MainContainer>
  )
}

export default ForgotPassword
