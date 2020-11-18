import styled, { css } from 'styled-components'

import {
  getColor,
  getFont,
} from '../../../app/helpers/theme'
import { removeBlueMark } from '../../../app/helpers/styles'

import expandArea from '../../../assets/images/expand_area.svg'

interface PropsStyled {
  hasError?: boolean;
  noResize?: boolean;
  disabled?: boolean;
}

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  font-family: ${getFont('robotoDefault')};
  font-size: 16px;
  ${removeBlueMark}
`

export const StyledTextarea = styled.textarea<PropsStyled>`
  font-family: ${getFont('robotoDefault')};
  width: 100%;
  min-height: 118px;

  font-size: 13px;
  padding: 12px 15px;
  background: ${(props: PropsStyled) => getColor(props?.hasError ? 'lightError' : 'grayBackground')};
  border: 1px solid ${(props: PropsStyled) => getColor(props?.hasError ? 'error' : 'stroke')};
  border-radius: 10px;
  box-sizing: border-box;
  overflow-y: auto;
  resize: ${(props: PropsStyled) => props?.noResize ? 'none' : 'vertical'};
  ${(props: PropsStyled) => {
    if (props?.disabled) {
      return css`
        pointer-events: none;
        opacity: 0.5;
      `
    }
    return css`
      &:hover, &:focus {
        border-color: ${props?.hasError ? getColor('error') : getColor('primary')};
      }
      &::placeholder {
        font-family: ${getFont('robotoDefault')};
        color: ${props?.hasError ? getColor('gray50') : getColor('gray')};
        height: 13px;
        font-size: 13px;
        font-size: 13px;
      }
    `
  }}

  &::-webkit-scrollbar
  {
    width: auto;
  }
  &::-webkit-scrollbar-track
  {
    width: 10px;
  }
  &::-webkit-scrollbar-thumb
  {
    border-radius: 20px;
    background-color: ${getColor('gray50')};
    border: 3px solid transparent;
    background-clip: content-box;
  }
  &::-webkit-resizer {
    background-image: url(${expandArea});
    background-size: cover;
    background-clip: content-box;
  }
  &::-webkit-scrollbar-corner {
    outline: none;
    border: none;
    background-color: transparent;
  }
`
