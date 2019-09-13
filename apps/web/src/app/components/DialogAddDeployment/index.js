import React from 'react'
import PropTypes from 'prop-types'

import { Dialog, Text, Button } from './styled'
import repoConnectImage from 'assets/images/repo-connect.png'

const DialogContainer = ({ handleClose, modalIsVisible }) => {
  return (
    <Dialog
      title='Connec to your code'
      isOpen={modalIsVisible}
      handleClose={handleClose}
    >
      <Text color='secondary' variant='h2'>
        Before starting your project, <br />
        you must connect your repository.
      </Text>

      <img
        src={repoConnectImage}
        alt='Connect your repo'
      />

      <Button color='secondary' variant='h2'>
        Connect to GitHub
      </Button>
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default DialogContainer
