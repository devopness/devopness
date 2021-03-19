import styled from 'styled-components'

import { getColor, getFont } from '../../helpers/theme'

import { ButtonProps } from './index'

const backgroundColor = (buttonType?: string) => {
  switch (buttonType) {
    case 'borderless':
      return 'transparent'
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return getColor('white')
    default:
      return getColor('primary')
  }
}

const getTextColor = (buttonType?: string) => {
  switch (buttonType) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return getColor('primary')
    default:
      return getColor('white')
  }
}

const getBorderStyle = (buttonType?: string) => {
  switch (buttonType) {
    case 'borderless':
      return 'none'
    default:
      return 'solid'
  }
}

const getBorderColor = (buttonType?: string) => {
  switch (buttonType) {
    case 'borderless':
      return getColor('transparent')
    case 'outlinedSecondary':
      return getColor('primary')
    case 'outlinedAuxiliary':
      return getColor('gray30')
    default:
      return getColor('primary')
  }
}

const getBorderWidth = (typeSize?: string) => {
  switch (typeSize) {
    case 'medium':
      return 1
    default:
      return 2
  }
}

const getTypeSize = (typeSize?: string) => {
  switch (typeSize) {
    case 'medium':
      return '27px'
    default:
      return '34px'
  }
}

export const BaseButton = styled.button<ButtonProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  ${(props) => props.revertOrientation && 'flex-direction: row-reverse;'}
  height: ${(props) => getTypeSize(props.typeSize)};
  line-height: 1;
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  text-transform: uppercase;
  cursor: pointer;
  padding: 5px 15px;
  margin: ${(props) => props.noMargin ? '0' : '0 15px'};
  border: 1px;
  border-radius: 25px;
  border-width: ${(props) => getBorderWidth(props.typeSize)};
  border-style: ${(props) => getBorderStyle(props.buttonType)};
  border-color: ${(props) => props.borderColor || getBorderColor(props.buttonType)};
  color: ${(props) => props.color || getTextColor(props.buttonType)};
  background-color: ${(props) => props.backgroundColor || backgroundColor(props.buttonType)};
  transition: filter 0.3s;

  &:hover:enabled, &:focus {
    filter: brightness(75%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
    cursor: not-allowed;
  }

  -webkit-user-select: none; /* Safari */
  -ms-user-select: none; /* IE 10 and IE 11 */
  user-select: none; /* Standard syntax */
`

export const ContentLoading = styled.div<ButtonProps>`
  width: 13px;
  height: 13px;

  ${(props) => {
    if (props.revertOrientation) {
      return 'margin-left: 10px'
    } else {
      return 'margin-right: 10px'
    }
  }};
`

export const ContentIcon = styled.div<ButtonProps>`
  width: 13px;
  height: 13px;

  ${(props) => {
    if (props.revertOrientation) {
      return 'margin-left: 9px'
    } else {
      return 'margin-right: 9px'
    }
  }};
`
