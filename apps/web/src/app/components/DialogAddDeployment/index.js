import React from 'react'
import PropTypes from 'prop-types'

import { Dialog, Text, Button, Container } from './styled'
import repoConnectImage from 'assets/images/repo-connect.png'

const DialogContainer = ({ handleClose, isVisible }) => {
  return (
    <Dialog
      title='Connect with your code'
      isOpen={isVisible}
      handleClose={handleClose}
    >
      <Container>
        <Text color='secondary' variant='h5'>
          Before starting your project, <br />
          you must connect your repository.
        </Text>

        <div>
          <img
            src={repoConnectImage}
            alt='Connect your repo'
          />
        </div>

        <div>
          <Button onClick={alert}>
            Connect to GitHub
          </Button>
        </div>
      </Container>
    </Dialog>
  )
}

DialogContainer.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default DialogContainer
