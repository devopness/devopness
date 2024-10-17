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
  font-family: ${getFont('roboto')};
  font-size: 16px;
  ${removeBlueMark}
`

export const StyledTextarea = styled.textarea<PropsStyled>`
  font-family: ${getFont('mono')};
  width: 100%;
  min-height: 118px;

  font-size: 13px;
  padding: 12px 15px;
  background: ${(props: PropsStyled) =>
    getColor(props?.hasError ? 'red.150' : 'indigo.100')};
  border: 1px solid
    ${(props: PropsStyled) =>
      getColor(props?.hasError ? 'red.500' : 'slate.300')};
  border-radius: 10px;
  box-sizing: border-box;
  overflow-y: auto;
  opacity: ${(props) => (props.readOnly ? '0.5' : '1')};
  color: ${getColor('blue.950')};
  resize: ${(props: PropsStyled) => (props?.noResize ? 'none' : 'vertical')};

  &:hover,
  &:focus {
    border-color: ${(props) =>
      props?.hasError ? getColor('red.500') : getColor('purple.800')};
    ${(props) => props.readOnly && `border: 1px solid ${getColor('slate.300')}`}
  }

  &::placeholder {
    font-family: ${getFont('roboto')};
    color: ${(props) =>
      props?.hasError ? getColor('gray.615') : getColor('slate.400')};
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
    background-color: ${getColor('gray.615')};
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
