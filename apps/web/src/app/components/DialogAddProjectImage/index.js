import React, { useState } from 'react'
import PropTypes from 'prop-types'

import Dialog from 'app/components/core/Dialogs/BaseDialog'
import ImageUploader from 'app/components/core/ImageUploader'

import imagePlaceholder from 'assets/images/box_logo.png'

const DialogContainer = ({ handleClose, modalIsVisible }) => {
  const [image, setImage] = useState(imagePlaceholder)

  return (
    <Dialog
      title='Make it happen'
      isOpen={modalIsVisible}
      handleClose={handleClose}
    >
      <ImageUploader maxSize={512} value={image} onChange={setImage} />
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default DialogContainer
