import styled from 'styled-components'

import { getColor, getFont } from 'app/helpers/theme'

const backgroundColor = (buttonType, custom) => {
  switch (buttonType) {
    case 'borderless':
      return 'transparent'
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return custom.backgroundColor || getColor('white')
    default:
      return custom.backgroundColor || getColor('primary')
  }
}

const getTextColor = (buttonType, custom) => {
  switch (buttonType) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return custom.color || getColor('primary')
    default:
      return custom.color || getColor('white')
  }
}

const getBorderStyle = (buttonType) => {
  switch (buttonType) {
    case 'borderless':
      return 'none'
    default:
      return 'solid'
  }
}

const getBorderColor = (buttonType, custom) => {
  switch (buttonType) {
    case 'borderless':
      return ''
    case 'outlinedSecondary':
      return custom.borderColor || getColor('primary')
    case 'outlinedAuxiliary':
      return custom.borderColor || getColor('gray20')
    default:
      return custom.borderColor || getColor('primary')
  }
}

const getBorderWidth = (typeSize) => {
  switch (typeSize) {
    case 'medium':
      return 1
    default:
      return 2
  }
}

const getTypeSize = (typeSize) => {
  switch (typeSize) {
    case 'medium':
      return '27px'
    default:
      return '34px'
  }
}

export const BaseButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  ${({ revertOrientation }) => {
    return revertOrientation && 'flex-direction: row-reverse;'
  }}

  cursor: pointer;
  outline: none;
  border: 1px;
  border-radius: 25px;
  font-family: ${getFont('robotoDefault')};
  text-transform: uppercase;
  padding: 5px 15px;
  font-size: 13px;
  margin: ${({ noMargin }) => noMargin ? '0' : '0 15px'};

  border-width: ${({ typeSize }) => getBorderWidth(typeSize)};
  border-style: ${({ buttonType }) => getBorderStyle(buttonType)};
  border-color: ${({ buttonType, custom }) => getBorderColor(buttonType, custom)};
  color: ${({ buttonType, custom }) => getTextColor(buttonType, custom)};
  background-color: ${({ buttonType, custom }) => backgroundColor(buttonType, custom)};
  height: ${({ typeSize }) => getTypeSize(typeSize)};
  line-height: 1;
  transition: filter 0.3s;

  &:hover:enabled {
    filter: brightness(75%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
  }
`

export const SmallWrapper = styled.div`
  width: 13px;
  height: 13px;
  ${({ icon, revertOrientation }) => {
    if (revertOrientation) {
      return icon ? 'margin-left: 9px' : 'margin-left: 10px'
    } else {
      return icon ? 'margin-right: 9px' : 'margin-right: 10px'
    }
  }};
`
