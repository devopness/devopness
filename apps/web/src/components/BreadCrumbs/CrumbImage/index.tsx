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

const CrumbImage = (props: CrumbImageProps) => {
  return (
    <Container
      id="container-crumb"
      className="container-crumb"
      primaryColor={props?.primaryColor}
    >
      <Tooltip
        title='Back to projects'
        placement='bottom-end'
        styles={{ background: getColor('gray40') }}
        disabled={false}
        onlyWithEllipsisPoints={false}
        simpleText={false}
      >
        <NodeContent
          id="node-content"
          className="node-content"
          onClick={() => {
            props?.imageOnClick()
          }}
        >
          <ContentImage
            theme={props?.theme}
            animationHideAndResizeImage={props?.animationHideAndResizeImage}
          />
        </NodeContent>
      </Tooltip>
    </Container>
  )
}

export default memo(CrumbImage)
