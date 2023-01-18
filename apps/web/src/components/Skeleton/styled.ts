import styled, { css } from 'styled-components'
import { getColor } from 'src/helpers/theme'

interface SkeletonProps {
  widthPercent?: number
  heightPercent?: number
  width?: number
  height?: number
  borderRadius?: number
}

const skeleton = css`
  background-color: ${getColor('loadingSkeleton')};
  animation-name: color;
  animation-duration: 1.6s;
  animation-iteration-count: infinite;

  @keyframes color {
    0% {
      background-color: ${getColor('loadingSkeleton')};
    }
    50% {
      background-color: ${getColor('grayBackground')};
    }
    100% {
      background-color: ${getColor('loadingSkeleton')};
    }
  }
`

export const SkeletonEffect = styled.div<SkeletonProps>`
  width: ${({ widthPercent, width }) =>
    widthPercent ? `${widthPercent}%` : `${width || 1}px`};
  height: ${({ heightPercent, height }) =>
    heightPercent ? `${heightPercent}%` : `${height || 1}px`};
  border-radius: ${(props) => props.borderRadius || 0}px;
  ${skeleton}
`
