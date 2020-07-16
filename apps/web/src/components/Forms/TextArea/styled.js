import styled from 'styled-components'

import {
  getColor,
  getPropsBackground,
  getFont,
} from 'app/helpers/theme'
import { removeBlueMark } from 'app/helpers/styles'

import expandArea from 'assets/images/expand_area.svg'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  font-family: ${getFont('robotoDefault')};
  font-size: 16px;
  ${removeBlueMark}
`

export const StyledTextarea = styled.textarea`
  font-family: ${getFont('robotoDefault')};
  width: 100%;
  min-height: 118px;

  font-size: 13px;
  padding: 12px 15px;
  background: ${({ hasError }) => getColor(!hasError ? 'grayBackground' : 'lightError')};
  border: 1px solid ${({ hasError }) => getColor(!hasError ? 'stroke' : 'error')};
  border-radius: 10px;
  box-sizing: border-box;
  overflow-y: auto;
  resize: ${({ noResize }) => noResize ? 'none' : 'vertical'};

  &:hover, &:focus {
    border-color: ${({ hasError }) => !hasError ? getPropsBackground('primary') : 'error'};
  }

  &::placeholder {
    font-family: ${getFont('robotoDefault')};
    color: ${({ hasError }) => hasError ? getColor('gray50') : getColor('gray')};
    height: '13px';
    font-size: '13px';
    font-size: 13px;
  }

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
