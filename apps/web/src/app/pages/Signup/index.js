import React from 'react'
import Grid from '@material-ui/core/Grid'

import SignupCover from 'app/components/Sign/SignupCover'
import SignupMenu from 'app/components/Sign/SignupMenu'
import SignupForm from 'app/components/Sign/SignupFormNew'

import { Container } from './styled'

const Signup = () => (
  <Container>
    <Grid container padding={0}>
      <Grid item xlg={4} lg={4} md={4} xs={12} sm={12}>
        <SignupCover />
      </Grid>

      <Grid item xlg={8} lg={8} md={8} xs={12} sm={12}>
        <SignupMenu />
        <SignupForm />
      </Grid>
    </Grid>
  </Container>
)

export default Signup
