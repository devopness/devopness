import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import { Header, Button } from '../styled'
import { Step } from './styled'

import useServers from 'app/redux/servers'

import { useWrappers } from 'app/helpers/redux'

const CommandStep = (props, nextStep) => {
  const { loading, openedServer, getServerCommand } = props.servers
  useEffect(() => {
    getServerCommand(openedServer.id)
  }, [])
  return (
    <Step {...props}>
      <Header variant='h4'>
        Please copy and paste the command generated bellow into your server
      </Header>
      <div>
        {openedServer.connect_command || 'Placeholder'}
      </div>
      <Grid container spacing={2}>
        <Button disabled={loading.projectList} nextStep={nextStep}>
            CONTINUE
        </Button>
      </Grid>
    </Step>
  )
}

CommandStep.propTypes = {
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
)(CommandStep)
