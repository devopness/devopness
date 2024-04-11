import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'
import { removeBlueMark } from '../../../helpers/styles'

import expandArea from '../../../assets/images/expand_area.svg'

interface PropsStyled {
  hasError?: boolean
  noResize?: boolean
  disabled?: boolean
}

export const Container = styled.div`
  display: flex;
  flex: 1;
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
  background: ${(props: PropsStyled) =>
    getColor(props?.hasError ? 'lightError' : 'grayBackground')};
  border: 1px solid
    ${(props: PropsStyled) => getColor(props?.hasError ? 'error' : 'stroke')};
  border-radius: 10px;
  box-sizing: border-box;
  overflow-y: auto;
  opacity: ${(props) => (props.readOnly ? '0.5' : '1')};
  color: ${getColor('secondary')};
  resize: ${(props: PropsStyled) => (props?.noResize ? 'none' : 'vertical')};

  &:hover,
  &:focus {
    border-color: ${(props) =>
      props?.hasError ? getColor('error') : getColor('primary')};
    ${(props) => props.readOnly && `border: 1px solid ${getColor('stroke')}`}
  }

  &::placeholder {
    font-family: ${getFont('robotoDefault')};
    color: ${(props) =>
      props?.hasError ? getColor('gray50') : getColor('gray')};
    height: 13px;
    font-size: 13px;
    font-size: 13px;
    ${(props) => props.readOnly && `color: #6F737C`}
  }

  &::-webkit-scrollbar {
    width: auto;
  }
  &::-webkit-scrollbar-track {
    width: 10px;
  }
  &::-webkit-scrollbar-thumb {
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
