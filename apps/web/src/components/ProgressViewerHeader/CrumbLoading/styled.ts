import styled, { css } from 'styled-components'
import { getColor } from '../../../helpers/theme'

interface LoadingBarData {
  widthLoadingBar: number
}

const skeleton = css`
  background-color: ${getColor('loadingSkeleton')};
  animation-name: loadingSkeleton;
  animation-duration: 1.6s;
  animation-iteration-count: infinite;

  @keyframes loadingSkeleton {
    0%,
    100% {
      background-color: ${getColor('loadingSkeleton')};
    }
    50% {
      background-color: ${getColor('grayBackground')};
    }
  }
`

export const LoadingBar = styled.div<LoadingBarData>`
  width: ${(props) => props.widthLoadingBar}px;
  height: 12px;
  border-radius: 2px;
  ${skeleton}
`

export const LoadingIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 4px;
  margin-right: 15px;
  ${skeleton}
`

export const LoadingRoundIcon = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  margin-right: 10px;
  ${skeleton}
`

export const LoadingSquareIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 4px;
  margin-right: 15px;
  ${skeleton}
`
