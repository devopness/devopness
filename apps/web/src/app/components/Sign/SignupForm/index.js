import React from 'react'
import { redirectTo } from '@reach/router'
import { useForm } from 'react-hook-form'

import Button from 'app/components/core/Button'
import {
  Input,
  Label
} from '../../../../components/Forms'
import Link from 'app/components/core/Link'
import Text from 'app/components/core/Text'

import { useAuth } from 'app/redux/auth'
import { useNotifications } from 'app/hooks/notification'
import { useFormError } from 'app/hooks/useFormError'

import { Container, Header } from './styled'

const SignupForm = () => {
  const { register, handleSubmit, errors, setError } = useForm()
  const { errorResponse, signUp, signupDone, setSignupDone, resetErrors } = useAuth()
  const { notifySuccess } = useNotifications()

  const termOfServices = <Link href='#'>Terms of service</Link>
  const privacyPolicy = <Link href='#'>Privacy Policy</Link>

  const onSubmit = data => {
    signUp(data)
  }

  if (signupDone) {
    setSignupDone(false)
    notifySuccess('Successfully sign up! You can login now :)')
    redirectTo('/login/')
  }

  useFormError(errorResponse, setError, resetErrors)

  return (
    <Container>
      <Header>
        Get started absolutely free.<br />
        No credit card needed.
      </Header>
      <Container>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Label value='Email Address' />
          <Input
            name='email'
            type='email'
            autoComplete='email'
            placeholder='name@project.com'
            error={errors?.email}
            inputref={register({ required: true })}
          />

          <Label value='Password' />
          <Input
            name='password'
            type='password'
            placeholder='+5 characters'
            autoComplete='current-password'
            error={errors?.password}
            inputref={register({
              required: true,
              minLength: {
                value: 6,
                message: 'Your password must be longer than 5 characters.'
              },
            })}
          />

          <Button
            type='submit'
          >
            Sign Up
          </Button>

          <Text variant='span'>
            By signing up you're agreeing to the Devopness {termOfServices} & {privacyPolicy}.
          </Text>
        </form>
      </Container>
    </Container>
  )
}

export default SignupForm
