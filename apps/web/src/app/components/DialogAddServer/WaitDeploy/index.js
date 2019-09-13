import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { buildStyles } from 'react-circular-progressbar'

import Grid from '@material-ui/core/Grid'
import Text from 'app/components/core/Text'
import Code from 'app/components/core/Code'
import DialogServerCreated from 'app/components/DialogServerCreated'

import bodyImage from 'assets/images/tetris-6p.gif'
import DoneGif from 'assets/images/tetris-7p.gif'

import { SubText, Button } from '../styled'
import {
  Step,
  Header,
  Loader,
  CircleLoader,
  ProgressBarContainer,
  CircularProgressBar,
  WaitContainer,
} from './styled'
import { getColor } from 'app/helpers/theme'

import useServers from 'app/redux/servers'
import useProjects from 'app/redux/projects'

import { useWrappers } from 'app/helpers/redux'
import { useNotifications } from 'app/hooks/notification'

const listStates = [
  'Setting up server...',
  'Setting php + nginx...',
  'Setting databases...',
  'Setting ssh keys...',
  'Finishing...',
  'Finished!',
]

const WaitStep = (props) => {
  const {
    createServer,
    loading,
    isPooling,
    openedServer,
    getServerCommand,
    stopStatusPooling,
    startStatusPooling,
  } = props.servers
  const { openedProject } = props.projects

  const { notifySuccess, notifyError } = useNotifications()
  const isConnected = (
    openedServer.connection_status &&
    openedServer.connection_status !== '?'
  )

  const [showLastStep, setShowLastStep] = useState(false) // TODO remove when backend is done
  const handleGoLastStep = () => {
    setShowLastStep(true)
    stopStatusPooling()
  }

  const [setupState, setSetupState] = useState(null) // TODO remove when backend is done
  const percentage = ((setupState !== null ? setupState + 1 : 0) / listStates.length) * 100
  const [newModalIsVisible, SetNewModalIsVisible] = useState(false)

  const handleSuccessClick = () => {
    SetNewModalIsVisible(true)
  }

  const handleClose = () => {
    SetNewModalIsVisible(false)
    props.handleClose()
  }

  useEffect(() => {
    showLastStep &&
    setupState === null &&
    listStates.map((_, i) =>
      setTimeout(
        () => setSetupState(i),
        (i + 1) * 3000))
  }, [showLastStep])

  useEffect(() => { createServer(props.data) }, [])

  useEffect(() => {
    !isConnected &&
    !isPooling &&
    openedServer.id &&
    startStatusPooling(openedServer.id)
  }, [openedServer.connection_status])

  useEffect(() => {
    !loading.serverCreation &&
    !openedServer.connect_command && (
      getServerCommand(openedServer.id)
    )
  }, [loading.serverCreation])

  return (
    <Step {...props}>
      <DialogServerCreated
        modalIsVisible={newModalIsVisible}
        handleClose={handleClose}
        userLogo={openedProject.logo_url}
      />

      <Header variant='h4'>
        It's coming!
      </Header>

      {/* TODO replace to !isConnected */}
      {!showLastStep
        ? (
          <div>
            <Text color='secondary'>
              Copy/paste the command above in your server to connect it with Devopness.
            </Text>

            <Code
              lang='bash'
              onCopySuccess={() => notifySuccess(`Copied to clipboard!`)}
              onCopyError={error => notifyError(error
                ? `Oops, unable to copy: ${JSON.stringify(error)}`
                : 'Command coped successfully!'
              )}
            >
              {openedServer.connect_command}
            </Code>

            <WaitContainer onClick={handleGoLastStep}>
              {openedServer.connect_command
                ? <Loader color={getColor('secondaryVariant')} size={4} />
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
            {/* // TODO: Replace to server setup loader */}
            <ProgressBarContainer>
              <CircularProgressBar
                value={percentage}
                strokeWidth={5}
                styles={buildStyles({
                  // Rotation of path and trail, in number of turns (0-1)
                  rotation: 0.5,
                  // Whether to use rounded or flat corners on the ends - can use 'butt' or 'round'
                  strokeLinecap: 'round',
                  // How long animation takes to go from one percentage to another, in seconds
                  pathTransitionDuration: 0.5,
                  // Colors
                  pathColor: getColor('primary'),
                  trailColor: getColor('stroke'),
                })}
              />

              <img
                alt='Waiting...'
                src={setupState + 1 === listStates.length
                  ? DoneGif
                  : bodyImage
                }
              />
            </ProgressBarContainer>

            <SubText>
              {setupState == null
                ? 'Please wait, your project will take off in a few moments...'
                : listStates[setupState]
              }
            </SubText>

            {/* // TODO: open DialogSuccess -> open DialogLandingPage */}
            <Grid container spacing={2}>
              <Button disabled={loading.projectList} onClick={handleSuccessClick}>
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
  projects: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default useWrappers(
  useServers,
  useProjects,
)(WaitStep)
