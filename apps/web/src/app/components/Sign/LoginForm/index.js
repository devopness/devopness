import React from 'react'
import { useForm } from 'react-hook-form'

import Button from 'app/components/core/Button'
// TODO: Change to Input
import Input from 'app/components/core/InputHook'
import Link from 'app/components/core/Link'

import { useAuth } from 'app/redux/auth'

import { Container, Header } from './styled'

const LoginForm = () => {
  const { login } = useAuth()
  const { register, handleSubmit, errors } = useForm()

  const onSubmit = data => {
    login(data)
  }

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
