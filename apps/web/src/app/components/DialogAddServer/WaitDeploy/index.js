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
        ? <div>
          <CodeDiv>
            {openedServer.connect_command}
          </CodeDiv>

          <Button onClick={toggleCreatedServer}>
          NEXT
          </Button>
        </div>

        : <div>
          <img src={loading.serverConfig ? DoneGif : bodyImage} alt='Waiting...' />

          <SubText>Please wait, your project will take off in a few moments</SubText>

          <Grid container spacing={2}>
            <Button disabled={loading.projectList} onClick={props.nextStep}>
              CONTINUE
            </Button>
          </Grid>
        </div>

      }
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
