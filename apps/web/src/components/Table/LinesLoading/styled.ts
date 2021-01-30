import styled, { css } from 'styled-components'
import { getColor } from '../../../helpers/theme'

const skelleton = css`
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

interface LoadingWrapperProps {
  alingEnd?: boolean;
}

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;

  div {
    &:first-child {
      margin-right: 15px;
    }
  }
`

export const LoadingBar = styled.div`
  width: 60%;
  height: 12px;
  border-radius: 2px;
  ${skelleton}
`

export const LoadingButton = styled.div`
  width: 80px;
  height: 25px;
  border-radius: 25px;
  ${skelleton}
`

export const LoadingIcon = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 5px;
  margin-right: 10px;
  ${skelleton}
`

export const LoadingWrapper = styled.div<LoadingWrapperProps>`
  display: flex;
  justify-content: ${(props) => props.alingEnd && 'flex-end'};
  align-items: center;
`
