import React, { memo } from 'react'

import Tooltip from '../../../app/components/core/Tooltip'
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
  animationHideAndResizeImage,
  theme,
  imageOnClick
}: CrumbImageProps) => {
  return (
    <Container
      id="container-crumb"
      className="container-crumb"
      primaryColor={primaryColor}
    >
      <NodeContent
        id="node-content"
        className="node-content"
        onClick={() => {
          imageOnClick()
        }}
      >
        <Tooltip
          title='Back to project'
          placement='bottom-end'
          styles={{ background: getColor('gray40') }}
          disabled={false}
          onlyWithEllipsisPoints={false}
          simpleText={false}
        >
          <ContentImage
            theme={theme}
            animationHideAndResizeImage={animationHideAndResizeImage}
          />
        </Tooltip>
      </NodeContent>
    </Container>
  )
}

export default memo(CrumbImage)
