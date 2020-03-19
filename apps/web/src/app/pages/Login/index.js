import React from 'react'
import Grid from '@material-ui/core/Grid'

import LoginCover from 'app/components/Sign/LoginCover'
import LoginMenu from 'app/components/Sign/LoginMenu'
import LoginForm from 'app/components/Sign/LoginForm'

import { Container } from './styled'

const Login = () => (
  <Container>
    <Grid container padding={0}>
      <Grid item xlg={4} lg={4} md={4} xs={12} sm={12}>
        <LoginCover />
      </Grid>

      <Grid item xlg={8} lg={8} md={8} xs={12} sm={12}>
        <LoginMenu />
        <LoginForm />
      </Grid>
    </Grid>
  </Container>
)

Login.propTypes = {
}

export default Login
