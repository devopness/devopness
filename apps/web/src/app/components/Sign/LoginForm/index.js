import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { useNotifications } from 'app/hooks/notification'
import { useAuth } from 'app/redux/auth'

// TODO: Change to Input
import Input from '../../../../components/Forms/InputHook'
import Button from 'app/components/core/Button'
import Link from 'app/components/core/Link'

import { Container, Header } from './styled'

const LoginForm = () => {
  const { login, setRequestErrors, errorResponse } = useAuth()
  const { notifyWarning } = useNotifications()
  const { register, handleSubmit, errors } = useForm()

  const onSubmit = data => {
    login(data)
  }

  useEffect(() => {
    errorResponse && notifyWarning(errorResponse?.message)
    setRequestErrors(null)
  }, [errorResponse])

  return (
    <Container>
      <Header>
        Be a happy DevOps.<br />
        Enter your account.
      </Header>
      <Container>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            name='email'
            type='email'
            label='Email Address'
            autoComplete='email'
            placeholder='name@project.com'
            error={errors?.email}
            inputref={register({ required: true })}
          />

          <Input
            name='password'
            type='password'
            label='Password'
            placeholder='+5 characters'
            autoComplete='current-password'
            error={errors?.password}
            inputref={register({ required: true })}
          />

          <Button type='submit'>
            Login
          </Button>
          <Link href='#' small>
            Forgot your password?
          </Link>
        </form>
      </Container>
    </Container>
  )
}

export default LoginForm
