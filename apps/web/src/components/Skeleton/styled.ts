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
  background-color: ${getColor('purple.300')};
  animation-name: color;
  animation-duration: 1.6s;
  animation-iteration-count: infinite;

  @keyframes color {
    0% {
      background-color: ${getColor('purple.300')};
    }
    50% {
      background-color: ${getColor('indigo.100')};
    }
    100% {
      background-color: ${getColor('purple.300')};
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
