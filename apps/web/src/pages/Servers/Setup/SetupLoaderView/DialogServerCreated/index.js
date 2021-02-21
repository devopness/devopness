import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Animated } from 'react-animated-css'

import { useServers } from '../../../../../redux/servers'

import DevopnessSignature from 'app/components/core/DevopnessSignature'
import imagePlaceholder from 'assets/images/box_logo.png'

import { getVideoAssetURLFor } from '../../../../../helpers/assets'

import {
  Dialog,
  VideoContainer,
  Header,
  SubText,
  Buttom,
  ContainerGrid,
  Footer,
  Video,
} from './styled'

export const VIDEOS = [getVideoAssetURLFor('1-Zoom-Out.mp4'), getVideoAssetURLFor('2-Terra-Loop.mp4')]

const DialogServerCreated = ({ handleClose, modalIsVisible, userLogo }) => {
  const [videoIndex, setVideoIndex] = useState(0)
  const { openedServer, resetOpenedServerData } = useServers()

  const handleNextVideo = () => {
    (videoIndex < VIDEOS.length) && setVideoIndex(videoIndex + 1)
  }

  const handleClick = () => window.open(`http://${openedServer.data?.ip_address}`, '_blank')

  const animate = (animation, delay, component) => (
    <Animated
      animateOnMount={false}
      animationIn={animation}
      isVisible={videoIndex !== 0}
      animationInDelay={delay}
    >
      {component}
    </Animated>
  )

  useEffect(() => {
    return () => {
      resetOpenedServerData()
    }
  }, [])

  return (
    <Dialog open={modalIsVisible} close={handleClose}>
      <ContainerGrid>
        {animate('flipInX', 800, <img src={userLogo || imagePlaceholder} alt='sorry' />)}
        {
          animate('bounceInUp', 100, (
            <Header>
              Make an impact<br />on the world
            </Header>
          ))
        }
        {
          animate('fadeInUp', 400, (
            <SubText>
              This is your IP now you can access your virtual machine<br />
              and start your project!
            </SubText>
          ))
        }
        {
          animate('fadeInUp', 600, (
            <Buttom background='success' onClick={handleClick}>
              Your Page
            </Buttom>
          ))
        }
        <Footer>{animate('fadeInUp', 600, <DevopnessSignature />)}</Footer>
      </ContainerGrid>

      <VideoContainer show={videoIndex === 0}>
        <Video
          autoPlay
          muted
          src={VIDEOS[0]}
          onEnded={handleNextVideo}
          alt='Loading...'
          preload={'auto'}
        />
      </VideoContainer>

      <VideoContainer show={videoIndex >= 1}>
        <Video
          autoPlay
          muted
          src={VIDEOS[1]}
          onEnded={handleNextVideo}
          alt='Loading...'
          loop
          preload={'auto'}
        />
      </VideoContainer>
    </Dialog>
  )
}

DialogServerCreated.propTypes = {
  modalIsVisible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  userLogo: PropTypes.string,
}

export default DialogServerCreated
