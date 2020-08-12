import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'
import { navigate } from '@reach/router'

import Loader from 'app/components/core/Loader'
import startGif from 'assets/images/tetris-5p.gif'
import LoaderGif from 'assets/images/loader-with-border.gif'

import { Step, Header, Button, ConfirmationItem } from '../styled'
import { LoaderContainer } from './styled'

import { useServers } from 'app/redux/servers'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'

const ConfirmationStep = (props) => {
  const [hasGifEnded, setHasGifEnded] = useState(false)

  const { profile } = useProfile()
  const { createServer, createServerReq, openedServer } = useServers()
  const { openedProject } = useProjects()

  const handleClick = () => {
    const { credentials, serverSpecs } = props.data

    const data = {
      'hostname': serverSpecs.name,
      'ip_address': credentials.ip_address,
      'ssh_port': credentials.ssh_port,
      'user_id': profile.data.id,
      'active': false,
      blueprint: {
        providers: [
          {
            name: credentials &&
              credentials.provider &&
              credentials.provider.value
              ? credentials.provider.value
              : 'self-hosted'
          }
        ],
        databases: [
          {
            name: credentials &&
              credentials.database &&
              credentials.database.value
              ? credentials.database.value
              : 'mysql'
          }
        ],
        tools: [
          {
            name: credentials &&
              credentials.tools &&
              credentials.tools.value
              ? credentials.tools.value
              : 'phpmyadmin'
          }
        ],
      }
    }

    createServer(data)
  }

  useEffect(() => {
    setTimeout(() => setHasGifEnded(LoaderGif), 3000)
  }, [])

  useEffect(() => {
    openedServer &&
      openedServer.id &&
      navigate(`/projects/${openedProject.id}/servers/add/${openedServer.id}/`)
  }, [openedServer])

  return (
    <Step StepItem={ConfirmationItem} {...props}>
      <Header variant='h4'>Are you ready?</Header>

      <img src={!hasGifEnded ? startGif : LoaderGif} alt='Select DB Manager' />

      <Grid container spacing={2}>
        {createServerReq.loading
          ? (
            <Grid item xs={12}>
              <LoaderContainer>
                <Loader variant='circle' text='Trying to reach your server...' />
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
