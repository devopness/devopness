import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import { useNotifications } from 'app/hooks/notification'

import Form from './Form'
import { Dialog, Text, Loader } from './styled'

const DialogContainer = ({ handleClose, modalIsVisible, ...props }) => {
  const { fetchRepository, openedRepository, repositories, resetOpenedRepository } = useRepositories()
  const { openedApplication, fetchApplication } = useApplications()
  const { notifyWarning } = useNotifications()

  useEffect(() => {
    openedRepository?.data?.full_name !== openedApplication?.repository &&
      resetOpenedRepository()
  }, [openedApplication])

  useEffect(() => {
    modalIsVisible &&
      openedApplication?.id &&
      fetchApplication(openedApplication.id)
  }, [modalIsVisible])

  useEffect(() => {
    if (
      modalIsVisible &&
      openedApplication &&
      openedApplication.repository &&
      openedApplication.source_provider &&
      openedApplication.source_provider.provider
    ) {
      fetchRepository({
        providerName: openedApplication.source_provider.provider,
        repositoryOwner: openedApplication.repository_owner,
        repositoryName: openedApplication.repository_name,
      })
    }

    if (
      modalIsVisible &&
      (
        openedApplication &&
        openedApplication.source_provider &&
        !openedApplication.source_provider.provider
      )
    ) {
      notifyWarning(`This application don't have a source provider connected`)
      handleClose()
    }
  }, [openedApplication])

  return (
    <Dialog
      title='Deploy Project'
      isOpen={modalIsVisible}
      handleClose={handleClose}
      overflow
    >
      <Text color='secondary' variant='h4'>
        Select your commit:
      </Text>

      {repositories.loading && !openedRepository?.data
        ? <Loader variant='circle' text='Loading branches...' />
        : <Form {...props} branches={openedRepository?.data?.branches} />}
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func,
}

export default DialogContainer
