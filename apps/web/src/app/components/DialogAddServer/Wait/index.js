import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import bodyImage from 'assets/images/tetris-6p.gif'
import DoneGif from 'assets/images/tetris-7p.gif'

import { SubText, Header, Button } from '../styled'
import { Step } from './styled'

import useServers from 'app/redux/servers'

import { useWrappers } from 'app/helpers/redux'

const WaitStep = (props) => {
  const { command, createServer } = props.servers

  useEffect(() => {
    createServer(props.data)
  })

  return (
    <Step {...props}>
      <Header variant='h4'>
        It's coming?
      </Header>

      <img src={command ? DoneGif : bodyImage} alt='Waiting...' />

      <SubText>Please wait, your project will take off in a few moments</SubText>

      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Button variant='text'>
            NO
          </Button>
        </Grid>

        <Grid item xs={6}>
          <Button disabled={!command}>
            YES
          </Button>
        </Grid>
      </Grid>
    </Step>
  )
}

WaitStep.propTypes = {
  values: PropTypes.object,
  errors: PropTypes.object,
  touched: PropTypes.object,
  handleChange: PropTypes.func,
  handleBlur: PropTypes.func,
  nextStep: PropTypes.func,
  handleSubmit: PropTypes.func,
  isSubmitting: PropTypes.bool,
  className: PropTypes.string,
  servers: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
}

export default useWrappers(
  useServers,
)(WaitStep)
