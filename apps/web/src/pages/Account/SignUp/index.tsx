import React from 'react'
import { Grid } from '@material-ui/core'
import { useForm } from 'react-hook-form'
import { redirectTo } from '@reach/router'
import 'animate.css/animate.min.css'

import {
  Input,
  Label,
  Button,
  Text,
  Container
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

import { useAuth } from '../../../app/redux/auth'
import { useNotifications } from '../../../app/hooks/notification'
import { useFormError } from '../../../app/hooks/useFormError'

import videoSignUp from 'assets/images/signup_devopness.mp4'

const SingUp: React.FC = (): JSX.Element => {
  const {
    register,
    handleSubmit,
    errors,
    setError
  } = useForm()

  const {
    errorResponse,
    signUp,
    signupDone,
    setSignupDone,
    resetErrors
  } = useAuth()

  const { notifySuccess } = useNotifications()

  const onSubmit = (data: Record<string, string>) => signUp(data)

  if (signupDone) {
    setSignupDone(false)
    notifySuccess('Successfully sign up! You can login now :)')
    redirectTo('/login/')
  }

  useFormError(errorResponse, setError, resetErrors)

  return (<MainContainer>
    <Grid container spacing={0}>
      <Grid item lg={4} md={4} xs={12} sm={12}>
        <Cover
          message=''
          logo='colored'
          padding='40px'
          renderBelow
          moreSpace
        >
          <Switch>
            <video autoPlay loop muted >
              <source src={videoSignUp} type='video/mp4' />
            </video>
          </Switch>
        </Cover>
      </Grid>
      <Grid item lg={8} md={8} xs={12} sm={12}>
        <ContainerForm>
          <Container>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Text title='Sign up to Devopness' subTitle='' />
              <Label value='Email Address' />
              <Input
                name='email'
                autoComplete='email'
                error={errors?.email}
                inputref={register({ required: true })}
              />
              <Label value='Password' />
              <Input
                name='password'
                type='password'
                autoComplete='current-password'
                placeholder='+5 characters'
                error={errors?.password}
                inputref={register({ required: true })}
              />
              <GridButtons>
                <RightButton>
                  <Button type='submit'>Sign Up</Button>
                </RightButton>
                <LeftButton>
                  <Link href='/login/'>Sing in instead</Link>
                </LeftButton>
              </GridButtons>
            </form>
          </Container>
        </ContainerForm>
      </Grid>
    </Grid>
  </MainContainer>)
}

export default SingUp
