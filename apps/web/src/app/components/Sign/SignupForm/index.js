import React from 'react'
import { redirectTo } from '@reach/router'
import { useForm } from 'react-hook-form'

import Button from 'app/components/core/Button'
import Input from 'app/components/core/InputHook'
import Link from 'app/components/core/Link'
import Text from 'app/components/core/Text'

import { useAuth } from 'app/redux/auth'
import { useNotifications } from 'app/hooks/notification'

import { Container, Header } from './styled'

const SignupForm = () => {
  const { register, handleSubmit, errors } = useForm()
  const { signUp, signupDone, setSignupDone } = useAuth()
  const { notifySuccess } = useNotifications()

  const termOfServices = <Link href='#'>Terms of service</Link>
  const privacyPolicy = <Link href='#'>Privacy Policy</Link>

  const onSubmit = data => {
    signUp(data)
  }

  if (signupDone) {
    setSignupDone(false)
    notifySuccess('Successfully sign up! You can login now :)')
    redirectTo('/login')
  }

  return (

    <Container>
      <Header>
        Get started absolutely free.<br />
        No credit card needed.
      </Header>
      <Container>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            name='email'
            type='email'
            label='Email Address'
            autoComplete='email'
            placeholder='name@project.com'
            hasError={errors.email}
            inputref={register({ required: true })}
          />

          <Input
            name='password'
            type='password'
            label='Password'
            placeholder='+5 characters'
            autoComplete='current-password'
            hasError={errors.password}
            inputref={register({ required: true })}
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
