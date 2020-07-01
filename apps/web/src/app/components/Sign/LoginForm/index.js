import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { useNotifications } from 'app/hooks/notification'
import { useAuth } from 'app/redux/auth'

// TODO: Change to Input
import {
  Input,
  Label
} from '../../../../components/Forms'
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
