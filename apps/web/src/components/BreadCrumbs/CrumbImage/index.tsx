import React, { memo } from 'react'

import { TooltipMuiV4 } from '../Tooltip/styled'
import { Container, NodeContent, ContentImage } from './styled'
import ArrowHead from 'src/components/Shared/Arrow/Head'
import { getColor } from 'src/helpers/theme'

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

function CrumbImage({
  imageOnClick,
  theme,
  animationHideAndResizeImage = false,
}: CrumbImageProps) {
  return animationHideAndResizeImage ? (
    <TooltipMuiV4
      title="All projects"
      placement="bottom-end"
    >
      <Container
        id="container-crumb"
        className="container-crumb"
        onClick={imageOnClick}
      >
        <NodeContent
          id="node-content"
          className="node-content"
        >
          <ContentImage
            theme={theme}
            animationHideAndResizeImage={animationHideAndResizeImage}
          />
        </NodeContent>

        <ArrowHead
          fill="white"
          stroke={getColor('slate.300')}
        />
      </Container>
    </TooltipMuiV4>
  ) : (
    <Container
      id="container-crumb"
      className="container-crumb"
      onClick={imageOnClick}
    >
      <NodeContent
        id="node-content"
        className="node-content"
      >
        <ContentImage
          theme={theme}
          animationHideAndResizeImage={animationHideAndResizeImage}
        />
      </NodeContent>

      <ArrowHead
        fill="white"
        stroke={getColor('slate.300')}
      />
    </Container>
  )
}

export default memo(CrumbImage)
