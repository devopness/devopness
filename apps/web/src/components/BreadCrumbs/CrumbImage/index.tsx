import React, { memo } from 'react'

import Tooltip from '../../../components/Tooltip'
import { getColor } from '../../../app/helpers/theme'

import {
  Container,
  NodeContent,
  ContentImage,
} from './styled'

export enum ImageThemes {
  Purple = "purple",
  Dark = "dark"
}

interface CrumbImageProps {
  /**
   * Change the border color
   */
  primaryColor?: string;
  /**
   * Enable/Disable animation hide and resize of image
   */
  animationHideAndResizeImage: boolean;
  /**
   * Default themes.
   * options: 'purple'; 'dark';
   */
  theme: ImageThemes;
  /**
   * Call method by clicking on the image crumb
   */
  imageOnClick(): void;
}

const CrumbImage = ({
  primaryColor,
  imageOnClick,
  theme,
  animationHideAndResizeImage
}: CrumbImageProps) => {
  return (
    <Container
      id='container-crumb'
      className='container-crumb'
      primaryColor={primaryColor}
    >
      <Tooltip
        title='Back to projects'
        placement='bottom-end'
        styles={{ backgroundColor: getColor('gray40') }}
      >
        <NodeContent
          id='node-content'
          className='node-content'
          onClick={imageOnClick}
        >
          <ContentImage
            theme={theme}
            animationHideAndResizeImage={animationHideAndResizeImage}
          />
        </NodeContent>
      </Tooltip>
    </Container>
  )
}

export default memo(CrumbImage)
