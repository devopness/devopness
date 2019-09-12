import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'

import imagePlaceholder from 'assets/images/box_logo.png'

import { Dialog, VideoContainer, Header, SubText, Buttom, ContainerGrid } from './styled'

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
      <ContainerGrid >
        <img src={imagePlaceholder} alt='sorry' />
        <Animated animationIn='bounceInUp' isVisible>
          <Header>
          Make an inpact<br />on the world
          </Header>
        </Animated>

        <Animated animationIn='fadeInUp' isVisible>
          <SubText>
            This is your IP that proves that your virtual machine<br /> is ready for you to start your project
          </SubText>
        </Animated>

        <Animated animationIn='fadeInUp' isVisible>
          <Buttom background='success'>
            Your Page
          </Buttom>
        </Animated>
      </ContainerGrid>
      <VideoContainer>
        <video
          autoPlay
          muted
          src={videos[videoIndex]}
          onEnded={handleNextVideo}
          alt='Loading...'
          loop={videoIndex}
        />
      </VideoContainer>
    </Dialog>
  )
}

DialogContainer.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default DialogContainer
