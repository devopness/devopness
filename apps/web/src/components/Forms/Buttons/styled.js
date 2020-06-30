import styled from 'styled-components'

import { getColor, getFont } from 'app/helpers/theme'

const backgroundColor = (typeButton, custom) => {
  switch (typeButton) {
    case 'borderless':
      return 'transparent'
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return custom.backgroundColor || getColor('white')
    default:
      return custom.backgroundColor || getColor('primary')
  }
}

const getTextColor = (typeButton, custom) => {
  switch (typeButton) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return custom.color || getColor('primary')
    default:
      return custom.color || getColor('white')
  }
}

const getBorderStyle = (typeButton) => {
  switch (typeButton) {
    case 'borderless':
      return 'none'
    default:
      return 'solid'
  }
}

const getBorderColor = (typeButton, custom) => {
  switch (typeButton) {
    case 'borderless':
      return ''
    case 'outlinedSecondary':
      return custom.borderColor || getColor('primary')
    case 'outlinedAuxiliary':
      return custom.borderColor || getColor('lightGray')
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

export const WrapperButtons = styled.div`
  display: flex;
  justify-content: ${({ alingEnd }) => alingEnd && 'flex-end'};
  align-items: center;

  width: 100%;
  height: 126px;
`

export const BaseButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;

  cursor: pointer;
  outline: none;
  border: 1px;
  border-radius: 25px;
  font-family: ${getFont('robotoDefault')};
  text-transform: uppercase;
  padding: 5px 15px;
  font-size: 13px;

  border-width: ${({ typeSize }) => getBorderWidth(typeSize)};
  border-style: ${({ typeButton }) => getBorderStyle(typeButton)};
  border-color: ${({ typeButton, custom }) => getBorderColor(typeButton, custom)};
  color: ${({ typeButton, custom }) => getTextColor(typeButton, custom)};
  background-color: ${({ typeButton, custom }) => backgroundColor(typeButton, custom)};
  height: ${({ typeSize }) => getTypeSize(typeSize)};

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
  margin-right: ${({ icon }) => icon ? '9px' : '10px'};
`
