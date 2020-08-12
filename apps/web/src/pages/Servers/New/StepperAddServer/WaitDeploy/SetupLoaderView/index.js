import React from 'react'
import PropTypes from 'prop-types'
import find from 'lodash/find'

import { useServers } from 'app/redux/servers'

import { useActions } from 'app/redux/actions'

import { buildStyles } from 'react-circular-progressbar'

import LoaderGif from 'assets/images/loader.gif'
import LaunchGif from 'assets/images/launch.gif'

import { getColor } from 'app/helpers/theme'
import { SubText, Button, FormContainer } from '../../styled'
import {
  Img,
  ProgressBarContainer,
  CircularProgressBar,
} from './styled'

const WaitStep = ({ onSuccessClick, step, maxSteps, message }) => {
  const percentage = (step && maxSteps) ? (step / maxSteps) * 100 : 0

  const { getFilteredActionsByResource } = useActions()
  const { openedServer } = useServers()
  const openedServerActions = find(getFilteredActionsByResource('server'), action => action.server_id === openedServer.id) || {}

  return (
    <>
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

        <Img
          alt='Waiting...'
          src={step && maxSteps && (step === maxSteps) && (openedServerActions.status === 'completed')
            ? LaunchGif
            : LoaderGif
          }
        />
      </ProgressBarContainer>

      <SubText>
        {message == null
          ? 'Please wait, your project will take off in a few moments...'
          : message
        }
      </SubText>

      {step && maxSteps && (step === maxSteps) &&
        (openedServerActions.status === 'completed') &&

        <FormContainer >
          <Button onClick={onSuccessClick}>
            Success
          </Button>
        </FormContainer>}
    </>
  )
}

WaitStep.propTypes = {
  onSuccessClick: PropTypes.func,
  step: PropTypes.number,
  maxSteps: PropTypes.number,
  message: PropTypes.string,
}

export default WaitStep
