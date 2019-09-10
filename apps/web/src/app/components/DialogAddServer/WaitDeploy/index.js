import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'
import Text from 'app/components/core/Text'
import Code from 'app/components/core/Code'

import bodyImage from 'assets/images/tetris-6p.gif'
import DoneGif from 'assets/images/tetris-7p.gif'

import { SubText, Header, Button } from '../styled'
import {
  Step,
  Loader,
  CircleLoader,
  WaitContainer,
} from './styled'
import { getColor } from 'app/helpers/theme'

import { useNotifications } from 'app/hooks/notification'
import useServers from 'app/redux/servers'
import { useWrappers } from 'app/helpers/redux'

const WaitStep = (props) => {
  const { createServer, loading, openedServer, getServerCommand } = props.servers
  const { notifySuccess, notifyError } = useNotifications()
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
            <Text color='secondary'>
              Copy/paste the command above in your server to connect it with Devopness.
            </Text>

            <Code
              lang='bash'
              handleCopySuccess={() => notifySuccess(`Copied to clipboard!`)}
              handleCopyError={error => notifyError(error
                ? `Oops, unable to copy: ${JSON.stringify(error)}`
                : 'Command coped successfully!'
              )}
            >
              {openedServer.connect_command}
            </Code>

            <WaitContainer>
              {openedServer.connect_command
                ? <Loader color={getColor('secondaryVariant')} size={4} onClick={toggleCreatedServer} />
                : <CircleLoader color={getColor('secondaryVariant')} size={20} />}

              <Text small>
                {!openedServer.connect_command
                  ? 'Loading...'
                  : 'Waiting connection...'}
              </Text>

            </WaitContainer>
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
