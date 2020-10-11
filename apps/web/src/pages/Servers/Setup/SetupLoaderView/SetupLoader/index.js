import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import find from 'lodash/find'
import { buildStyles } from 'react-circular-progressbar'

import LoaderGif from 'assets/images/loader.gif'
import LaunchGif from 'assets/images/launch.gif'

import { useServers } from 'app/redux/servers'
import { useActions } from 'app/redux/actions'

import { getColor } from 'app/helpers/theme'

import {
  ContentFlex,
  ContentButton,
  ProgressBarContainer,
  Img,
  CircularProgressBar,
  TextDescription,
  Button,
} from './styled'

const SetupLoader = ({ onSuccessClick, step, maxSteps, message }) => {
  const [percentage, setPercentage] = useState(0)

  const { getFilteredActionsByResource } = useActions()
  const { openedServer } = useServers()

  const openedServerActions = find(
    getFilteredActionsByResource('server'),
    action => action.servers[0].server_id === openedServer.id
  )

  const handleStepStatus = (stepStatus) => {
    if (openedServerActions?.servers[0].status === stepStatus) {
      return step === maxSteps
    }

    return false
  }

  useEffect(() => {
    if (step && maxSteps) {
      const calcPercentage = (step / maxSteps) * 100
      setPercentage(calcPercentage)
    }
  }, [step])

  return (
    <ContentFlex>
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

        <Img alt='Waiting...' src={handleStepStatus('completed') ? LaunchGif : LoaderGif} />
      </ProgressBarContainer>

      <TextDescription>{message || ''}</TextDescription>

      {
        handleStepStatus('completed') &&
        <ContentButton>
          <Button type='button' onClick={onSuccessClick} >Success</Button>
        </ContentButton>
      }
    </ContentFlex>
  )
}

SetupLoader.propTypes = {
  onSuccessClick: PropTypes.func,
  step: PropTypes.number,
  maxSteps: PropTypes.number,
  message: PropTypes.string,
}

export default SetupLoader
