import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { useDeployments } from 'app/redux/deployments'

import { Dialog, Text, Loader } from './styled'
import Form from './Form'

// TODO: parse branches to SelectOptions
// TODO: onSubmit change creatingProject

const DialogContainer = ({ handleClose, modalIsVisible, ...props }) => {
  const { creatingDeployment, projectDetails, fetchBranches } = useDeployments()

  useEffect(() => {
    // eslint-disable-next-line no-debugger
    // debugger
    modalIsVisible && creatingDeployment.project &&
      fetchBranches(creatingDeployment.project)
  }, [modalIsVisible])

  console.log(projectDetails, creatingDeployment)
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
        : <Form {...props} />}
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func,
}

export default DialogContainer
