import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import Loader from 'app/components/core/Loader'
import startGif from 'assets/images/tetris-5p.gif'
import LoaderGif from 'assets/images/loader-with-border.gif'

import { Step, Header, Button, ConfirmationItem } from '../styled'
import { LoaderContainer } from './styled'
import { useServers } from 'app/redux/servers'
import { isMobile } from 'app/helpers/theme'

const ConfirmationStep = (props) => {
  const { createServer, createServerReq } = useServers()
  const [hasGifEnded, setHasGifEnded] = useState(false)

  const handleClick = () => createServer(props.data)

  useEffect(() => {
    setTimeout(() => setHasGifEnded(LoaderGif), 3000)
  }, [])

  useEffect(() => {
    createServerReq.data && props.nextStep()
  }, [createServerReq.data])

  return (
    <Step StepItem={ConfirmationItem} {...props}>
      <Header variant='h4'>Are you ready?</Header>

      <img src={!hasGifEnded ? startGif : LoaderGif} alt='Select DB Manager' />

      <Grid container className={isMobile() && 'MuiGrid-direction-xs-column-reverse'} spacing={2}>
        {createServerReq.loading
          ? (
            <Grid item xs={12}>
              <LoaderContainer>
                <Loader variant='circle' text='Trying to create server...' />
              </LoaderContainer>
            </Grid>
          )
          : (
            <>
              <Grid item xs={12} sm={6}>
                <Button variant='outlined' onClick={props.handleClose}>
                  No
                </Button>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Button onClick={handleClick} disabled={createServerReq.loading || createServerReq.error}>
                  Yes
                </Button>
              </Grid>
            </>
          )}
      </Grid>
    </Step >
  )
}

ConfirmationStep.propTypes = {
  nextStep: PropTypes.func,
  data: PropTypes.object,
  handleClose: PropTypes.func,
}

export default ConfirmationStep
