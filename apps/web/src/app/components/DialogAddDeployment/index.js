import React from 'react'
import PropTypes from 'prop-types'

import { Dialog, Text } from './styled'
import Form from './Form'

const DialogContainer = ({ handleClose, modalIsVisible, onDeployClick }) => {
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

      <Form />
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func.isRequired,
}

export default DialogContainer
