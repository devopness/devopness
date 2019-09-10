import React, { useState } from 'react'
import PropTypes from 'prop-types'

import { Dialog, Video } from './styled'

const DialogContainer = ({ handleClose, modalIsVisible }) => {
  const [videoIndex, setVideoIndex] = useState(0)

  const videos = [
    'https://staging.devopness.com/videos/1-Zoom-Out.mp4',
    'https://staging.devopness.com/videos/2-Terra-Loop.mp4',
  ]

  const handleNextVideo = () => {
    (videoIndex < videos.length) && setVideoIndex(videoIndex + 1)
  }

  return (
    <Dialog
      title='Make it happen'
      isOpen={modalIsVisible}
      handleClose={handleClose}
    >
      <Video autoPlay muted src={videos[videoIndex]} onEnded={handleNextVideo} alt='Loading...' />
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default DialogContainer
