'use client'

import { memo } from 'react'
import ArrowHead from 'src/app/_components/ArrowHead'
import Tooltip from 'src/app/_components/Tooltip'
import { getColor } from 'src/helpers/theme'

import { Container, ContentImage, NodeContent } from './styled'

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
    <Tooltip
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
            $animationHideAndResizeImage={animationHideAndResizeImage}
          />
        </NodeContent>

        <ArrowHead
          fill="white"
          stroke={getColor('slate.300')}
        />
      </Container>
    </Tooltip>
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
          $animationHideAndResizeImage={animationHideAndResizeImage}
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
