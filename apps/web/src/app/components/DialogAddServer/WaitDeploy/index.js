import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import bodyImage from 'assets/images/tetris-6p.gif'
import DoneGif from 'assets/images/tetris-7p.gif'

import { SubText, Header, Button } from '../styled'
import { Step, CodeDiv } from './styled'

import useServers from 'app/redux/servers'
import { useWrappers } from 'app/helpers/redux'

const WaitStep = (props) => {
  const { createServer, loading, openedServer, getServerCommand } = props.servers
  // TODO: replace to a real server creation
  const [createdServer, setCreatedServer] = useState(false)

  useEffect(() => {
    createServer(props.data)
  }, [])

  useEffect(() => {
    if (loading.serverCreation === false) {
      getServerCommand(openedServer.id)
    }
  }, [loading.serverCreation])

  const toggleCreatedServer = () =>
    setCreatedServer(!createdServer)

  return (
    <Step {...props}>
      <Header variant='h4'>
        It's coming?
      </Header>

      {!createdServer
        ? (
          <div>
            <CodeDiv>
              {openedServer.connect_command}
            </CodeDiv>
            // TODO: add aux text to connection command

            // TODO: Use a loader to await until server is connected
            <Button onClick={toggleCreatedServer}>
              NEXT
            </Button>
          </div>
        )
        : (
          <div>
            // TODO: Replace to server setup loader
            <img src={loading.serverConfig ? DoneGif : bodyImage} alt='Waiting...' />

            <SubText>Please wait, your project will take off in a few moments</SubText>

            // TODO: open DialogSuccess -> open DialogLangingPage
            <Grid container spacing={2}>
              <Button disabled={loading.projectList} onClick={props.nextStep}>
                Success
              </Button>
            </Grid>
          </div>
        )
      }
    </Step>
  )
}

WaitStep.propTypes = {
  nextStep: PropTypes.func,
  servers: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  values: PropTypes.object,
  errors: PropTypes.object,
  touched: PropTypes.object,
  handleChange: PropTypes.func,
  handleBlur: PropTypes.func,
  handleSubmit: PropTypes.func,
  isSubmitting: PropTypes.bool,
  className: PropTypes.string,
}

export default useWrappers(
  useServers,
)(WaitStep)
