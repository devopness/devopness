import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { Dialog, Text, Loader } from './styled'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import Form from './Form'

const DialogContainer = ({ handleClose, modalIsVisible, ...props }) => {
  const { fetchRepository, openedRepository, repositories } = useRepositories()
  const { openedApplication } = useApplications()

  useEffect(() => {
    if (modalIsVisible) {
      fetchRepository({
        providerName: openedApplication.source_provider.provider,
        repositoryInfo: openedApplication.repository,
      })
    }
  }, [modalIsVisible])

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

      {repositories.loading && !openedRepository
        ? <Loader variant='circle' text='Loading branches...' />
        : <Form {...props} branches={openedRepository && openedRepository.branches} />}
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func,
}

export default DialogContainer
