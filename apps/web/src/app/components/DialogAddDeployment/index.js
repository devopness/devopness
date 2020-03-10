import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { useDeployments } from 'app/redux/deployments'

import DialogAddDeploymentBranch from 'app/components/DialogAddDeployment'

import { Dialog, Text, Loader } from './styled'
import Form from './Form'

const DialogContainer = ({ handleClose, modalIsVisible, ...props }) => {
  const { creatingDeployment, projectDetails, fetchBranches } = useDeployments()

  useEffect(() => {
    modalIsVisible && creatingDeployment.project &&
      fetchBranches(creatingDeployment.project.name)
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

      {projectDetails.loading
        ? <Loader variant='circle' text='Loading branches...' />
        : <Form {...props} branches={projectDetails.data.branches} />}
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func,
}

export default DialogContainer
