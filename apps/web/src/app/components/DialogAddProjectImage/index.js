import React from 'react'
import PropTypes from 'prop-types'

import ImageUploader from 'app/components/core/ImageUploader'

import { Dialog, Text } from './styled'
import imagePlaceholder from 'assets/images/box_logo.png'

const DialogContainer = ({ handleClose, modalIsVisible, currentImage, handleImageChange }) => {
  return (
    <Dialog
      title='Make it happen'
      isOpen={modalIsVisible}
      handleClose={handleClose}
    >
      <Text color='secondary' variant='h4'>
        Please follow the image restrictions.
      </Text>

      <ImageUploader
        maxSize={512}
        value={currentImage || imagePlaceholder}
        onChange={handleImageChange}
      />
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  currentImage: PropTypes.string.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleImageChange: PropTypes.func.isRequired,
}

export default DialogContainer
