import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'

import imagePlaceholder from 'assets/images/box_logo.png'
import DevopnessSignature from 'app/components/core/DevopnessSignature'

import {
  Dialog,
  VideoContainer,
  Header,
  SubText,
  Buttom,
  ContainerGrid,
  Footer,
} from './styled'

const DialogContainer = ({ handleClose, modalIsVisible, userLogo }) => {
  const [videoIndex, setVideoIndex] = useState(0)

  const videos = [
    'https://staging.devopness.com/videos/1-Zoom-Out.mp4',
    'https://staging.devopness.com/videos/2-Terra-Loop.mp4',
  ]

  const handleNextVideo = () => {
    (videoIndex < videos.length) && setVideoIndex(videoIndex + 1)
  }

  const handleClick = () =>
    window.open('https://tremtec-staging.s3-us-west-2.amazonaws.com/media/landing_page.html', '_blank')

  return (
    <Dialog
      title='Make it happen'
      isOpen={modalIsVisible}
      handleClose={handleClose}
    >
      <ContainerGrid >
        <Animated animateOnMount={false} animationIn='flipInX' isVisible={videoIndex} animationInDelay={800}>
          <img src={userLogo || imagePlaceholder} alt='sorry' />
        </Animated>
        <Animated animateOnMount={false} animationIn='bounceInUp' isVisible={videoIndex} nimationInDelay={100}>
          <Header>
          Make an inpact<br />on the world
          </Header>
        </Animated>

        <Animated animateOnMount={false} animationIn='fadeInUp' isVisible={videoIndex} animationInDelay={400}>
          <SubText>
            This is your IP that proves that your virtual machine<br /> is ready for you to start your project
          </SubText>
        </Animated>

        <Animated animateOnMount={false} animationIn='fadeInUp' isVisible={videoIndex} animationInDelay={600}>
          <Buttom background='success' onClick={handleClick}>
            Your Page
          </Buttom>
        </Animated>

        <Footer>
          <Animated animateOnMount={false} animationIn='fadeInUp' isVisible={videoIndex} animationInDelay={600}>
            <DevopnessSignature />
          </Animated>
        </Footer>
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
  userLogo: PropTypes.string.isRequired,
}

export default DialogContainer
