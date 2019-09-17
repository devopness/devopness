import React, { useState, useMemo } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import startGif from 'assets/images/tetris-5p.gif'
import endGif from 'assets/images/tetris-6p.gif'

import { Step, Header, Button } from '../styled'

const ConfirmationStep = (props) => {
  const [hasGifEnded, setHasGifEnded] = useState(false)
  useMemo(() => {
    setTimeout(() => setHasGifEnded(endGif), 3000)
  }, [])

  return (
    <Step {...props}>
      <Header variant='h4'>Are you ready?</Header>

      <img src={!hasGifEnded ? startGif : endGif} alt='Select DB Manager' />

      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Button variant='outlined' onClick={props.handleClose}>
            No
          </Button>
        </Grid>

        <Grid item xs={6}>
          <Button onClick={props.nextStep}>
            Yes
          </Button>
        </Grid>
      </Grid>
    </Step>
  )
}

ConfirmationStep.propTypes = {
  nextStep: PropTypes.func,
  handleClose: PropTypes.func.isRequired,
}

export default ConfirmationStep
