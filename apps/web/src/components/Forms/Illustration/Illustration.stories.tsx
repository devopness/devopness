import React from 'react'
import type { Meta, Story } from '@storybook/react-vite'
import styled from 'styled-components'

import type { IllustrationProps } from '.'
import Illustration from '.'
import { getImageAssetURLFor } from '../../../helpers/assets'
import Container from '../Container'

const imageOptions = {
  LOGO_PNG: getImageAssetURLFor('logo.png'),
  REPO_CONNECT_PNG: getImageAssetURLFor('repo-connect.png'),
  LOGO_DEVOPNESS_ALFA_PNG: getImageAssetURLFor('logo_devopness_alfa.png'),
  UPLOAD_LOGO_SVG: getImageAssetURLFor('upload_logo_512px-01.svg'),
  WOLF_AVATAR_SVG: getImageAssetURLFor('wolf_avatar.svg'),
  TETRIS_LOADER_GIF: getImageAssetURLFor('tetris-loader.gif'),
  LOADER_GIF: getImageAssetURLFor('loader.gif'),
  LAUNCH_GIF: getImageAssetURLFor('launch.gif'),
  UBUNTU_SVG: getImageAssetURLFor('ubuntu_dvpn.svg'),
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

export default {
  title: 'Form/Illustration',
  component: Illustration,
  argTypes: {
    image: {
      options: Object.keys(imageOptions),
      control: {
        type: 'select',
      },
    },
  },
} as Meta

interface TemplateArgs extends IllustrationProps {
  image: keyof typeof imageOptions
}

const Template: Story<TemplateArgs> = (args) => (
  <Container>
    <Illustration>
      <WrapperContainer>
        <Img src={imageOptions[args.image]} />
      </WrapperContainer>
    </Illustration>
  </Container>
)

export const Default = Template.bind({})

Default.args = {
  image: 'LOGO_DEVOPNESS_ALFA_PNG',
}
