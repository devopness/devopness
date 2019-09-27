import React from 'react'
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

const WaitStep = ({ onSuccessClick, step, maxSteps, message }) => {
  const percentage = (step && maxSteps) ? (step / maxSteps) * 100 : 0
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
          src={step && maxSteps && (step === maxSteps)
            ? DoneGif
            : bodyImage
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
  step: PropTypes.number,
  maxSteps: PropTypes.number,
  message: PropTypes.string,
}

export default WaitStep
