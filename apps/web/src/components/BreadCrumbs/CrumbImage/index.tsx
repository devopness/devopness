import React, { memo } from 'react'

import Tooltip from 'src/components/Tooltip'
import ArrowHead from 'src/components/Shared/Arrow/Head'
import { getColor } from 'src/helpers/theme'

import { Container, NodeContent, ContentImage } from './styled'

export enum ImageThemes {
  Purple = 'purple',
  Dark = 'dark',
}

interface CrumbImageProps {
  /**
   * Enable/Disable animation hide and resize of image
   */
  animationHideAndResizeImage: boolean
  /**
   * Default themes.
   * options: 'purple'; 'dark';
   */
  theme: ImageThemes
  /**
   * Call method by clicking on the image crumb
   */
  imageOnClick(): void
}

const CrumbImage = ({
  imageOnClick,
  theme,
  animationHideAndResizeImage = false,
}: CrumbImageProps) => {
  return (
    <Tooltip
      title="Back to projects"
      placement="bottom-end"
      styles={{ backgroundColor: getColor('gray40') }}
    >
      <Container
        id="container-crumb"
        className="container-crumb"
        onClick={imageOnClick}
      >
        <NodeContent id="node-content" className="node-content">
          <ContentImage
            theme={theme}
            animationHideAndResizeImage={animationHideAndResizeImage}
          />
        </NodeContent>

        <ArrowHead fill="white" stroke={getColor('stroke')} />
      </Container>
    </Tooltip>
  )
}

export default memo(CrumbImage)
