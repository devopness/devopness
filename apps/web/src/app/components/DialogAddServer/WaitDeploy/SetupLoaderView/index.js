import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { buildStyles } from 'react-circular-progressbar'

import Grid from '@material-ui/core/Grid'

import bodyImage from 'assets/images/tetris-6p.gif'
import DoneGif from 'assets/images/tetris-7p.gif'

import { getColor } from 'app/helpers/theme'
import { SubText, Button } from '../../styled'
import {
  Img,
  ProgressBarContainer,
  CircularProgressBar,
} from './styled'

const listStates = [
  'Setting up server...',
  'Setting php + nginx...',
  'Setting databases...',
  'Setting ssh keys...',
  'Finishing...',
  'Finished!',
]

const WaitStep = ({ onSuccessClick }) => {
  const [setupState, setSetupState] = useState(null) // TODO remove when backend is done
  const percentage = ((setupState !== null ? setupState + 1 : 0) / listStates.length) * 100

  useEffect(() => {
    setupState === null && listStates
      .map((_, i) => setTimeout(
        () => setSetupState(i),
        (i + 1) * 1000)
      )
  }, [])

  return (
    <>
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

        <Img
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

      {setupState + 1 === listStates.length &&
        <Grid container spacing={2}>
          <Button onClick={onSuccessClick}>
            Success
          </Button>
        </Grid>}
    </>
  )
}

WaitStep.propTypes = {
  onSuccessClick: PropTypes.func,
}

export default WaitStep
