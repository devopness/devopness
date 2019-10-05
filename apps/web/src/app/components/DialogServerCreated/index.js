import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'

import DevopnessSignature from 'app/components/core/DevopnessSignature'
import { useServers } from 'app/redux/servers'

import { isMobile } from 'app/helpers/theme'

import imagePlaceholder from 'assets/images/box_logo.png'

import {
  Dialog,
  VideoContainer,
  Header,
  SubText,
  Buttom,
  ContainerGrid,
  Footer,
} from './styled'

import { VIDEOS } from './constants'

const DialogContainer = ({ handleClose, modalIsVisible, userLogo }) => {
  const [videoIndex, setVideoIndex] = useState(0)
  const { openedServer } = useServers()
  const handleNextVideo = () => {
    (videoIndex < VIDEOS.length) && setVideoIndex(videoIndex + 1)
  }

  const handleClick = () => window.open(`https://${openedServer.ip_address}`, '_blank')

  const animate = (animation, delay, component) => (
    <Animated animateOnMount={false} animationIn={animation} isVisible={videoIndex !== 0} animationInDelay={delay}>
      {component}
    </Animated>

  )

  return (
    <Dialog
      isOpen={modalIsVisible}
      handleClose={handleClose}
      fullScreen={isMobile()}
    >
      <ContainerGrid >

        {animate('flipInX', 800,
          <img src={userLogo || imagePlaceholder} alt='sorry' />
        )}

        {animate('bounceInUp', 100,
          (
            <Header>
              Make an impact<br />on the world
            </Header>
          )
        )}

        {animate('fadeInUp', 400,
          (
            <SubText>
              This is your IP now you can access your virtual machine<br />
              and start your project!
            </SubText>
          )
        )}

        {animate('fadeInUp', 600,
          (
            <Buttom background='success' onClick={handleClick}>
              Your Page
            </Buttom>
          )
        )}

        <Footer>
          {animate('fadeInUp', 600,
            <DevopnessSignature />
          )}
        </Footer>
      </ContainerGrid>

      <VideoContainer fullScreen={isMobile()}>
        <video
          autoPlay
          muted
          src={VIDEOS[videoIndex]}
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
  userLogo: PropTypes.string,
}

export default DialogContainer
