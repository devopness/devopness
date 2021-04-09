import React from 'react'

import { storiesOf } from '@storybook/react'
import { withKnobs, radios } from '@storybook/addon-knobs'

import styled from 'styled-components'

import Container from '../Container'
import Illustration from '.'

import logoPNG from 'assets/images/logo.png'
import repoConnect from 'assets/images/repo-connect.png'

import tetrisLoader from 'assets/images/tetris-loader.gif'

import imagePlaceholderSVG from 'assets/images/upload_logo_512px-01.svg'
import wolfSVG from 'assets/images/wolf_avatar.svg'
import { getImageAssetURLFor } from '../../../helpers/assets'

const LOADER_GIF = getImageAssetURLFor('loader.gif')
const LAUNCH_GIF = getImageAssetURLFor('launch.gif')
const UBUNTU_SVG = getImageAssetURLFor('ubuntu_dvpn.svg')
const LOGO_DEVOPNESS_ALFA = getImageAssetURLFor('logo_devopness_alfa.png')

type StyledProps = {
  imagePath: string
}

const WrapperContainer = styled.div`
  width: 100%;
  height: 100%;
  max-width: 84px;
  max-height: 84px;
`

const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  height: auto;
`

const ImageSVG = styled.div<StyledProps>`
  background: ${(props) => `url(${props.imagePath})`};
  background-position: center;
  background-size: contain;
  background-repeat: no-repeat;
  height: 84px;
  width: 84px;
`

export const Default = () => {
  const optionsImages = {
    image1: logoPNG,
    image2: repoConnect,
    image3: LOGO_DEVOPNESS_ALFA,
  }

  const imageSelected = radios('Images:', optionsImages, optionsImages.image1)

  return (
    <Container>
      <Illustration>
        <WrapperContainer>
          <Img src={imageSelected} />
        </WrapperContainer>
      </Illustration>
    </Container>
  )
}

export const Gifs = () => {
  const optionsImages = {
    image1: LOADER_GIF,
    image2: LAUNCH_GIF,
    image3: tetrisLoader,
  }

  const imageSelected = radios('Images:', optionsImages, optionsImages.image1)

  return (
    <Container>
      <Illustration>
        <WrapperContainer>
          <Img src={imageSelected} />
        </WrapperContainer>
      </Illustration>
    </Container>
  )
}

export const SVG = () => {
  const optionsImages = {
    image1: UBUNTU_SVG,
    image2: imagePlaceholderSVG,
    image3: wolfSVG,
  }

  const imageSelected = radios('Images:', optionsImages, optionsImages.image1)

  return (
    <Container>
      <Illustration>
        <WrapperContainer>
          <ImageSVG imagePath={imageSelected} />
        </WrapperContainer>
      </Illustration>
    </Container>
  )
}

storiesOf('Forms/Illustration', module)
  .addDecorator(withKnobs)
  .add('Default', () => <Default />)
  .add('Gifs', () => <Gifs />)
  .add('SVG', () => <SVG />)
