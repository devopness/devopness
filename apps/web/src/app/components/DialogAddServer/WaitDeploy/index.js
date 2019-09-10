import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'
import Text from 'app/components/core/Text'

import bodyImage from 'assets/images/tetris-6p.gif'
import DoneGif from 'assets/images/tetris-7p.gif'

import { SubText, Header, Button } from '../styled'
import {
  Step,
  Loader,
  CodeDiv,
  WaitContainer,
} from './styled'
import { getColor } from 'app/helpers/theme'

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

            <Text color='secondary'>
              Copy/paste the command above in your server to connect it with Devopness.
            </Text>

            <WaitContainer>
              <Loader color={getColor('secondaryVariant')} size={4} />

              <Text small>
                {!openedServer.connect_command
                  ? 'Loading...'
                  : 'Waiting connection...'}
              </Text>

            </WaitContainer>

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
