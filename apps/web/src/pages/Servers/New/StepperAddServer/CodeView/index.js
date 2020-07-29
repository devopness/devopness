import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { useServers } from 'app/redux/servers'

import CommandView from './CommandView'

import { Loader, Header } from './styled'
import { WaitDeployItem, Step } from '../styled'

const CodeView = (props) => {
  const {
    openedServer,
    getConnectionCommand,
  } = useServers()

  // Load connection command
  useEffect(() => {
    const debouncer = setTimeout(() => {
      const shouldLoadConnectCommand = (
        !openedServer.connect_command &&
        openedServer.id
      )
      if (shouldLoadConnectCommand) {
        getConnectionCommand(openedServer.id)
      }
    }, 500)
    return () => {
      clearTimeout(debouncer)
    }
  }, [openedServer])

  return (
    <Step StepItem={WaitDeployItem} {...props}>

      <Header variant='h4'>
        Getting connection command...
      </Header>

      {
        openedServer.id === parseInt(props.serverInfo)
          ? openedServer.connect_command
            ? <CommandView connectionCommand={openedServer.connect_command} />
            : <Loader variant='circle' text='Loading...' />
          : <Loader variant='circle' text='Loading...' />
      }
    </Step>
  )
}

CodeView.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  serverInfo: PropTypes.string,
}

export default CodeView
