import styled from 'styled-components'

import { getColor, getFont } from '../../app/helpers/theme'

import { ButtonProps } from './index'

const backgroundColor = (buttonType?: string, value?: string) => {
  switch (buttonType) {
    case 'borderless':
      return 'transparent'
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return value || getColor('white')
    default:
      return value || getColor('primary')
  }
}

const getTextColor = (buttonType?: string, value?: string) => {
  switch (buttonType) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return value || getColor('primary')
    default:
      return value || getColor('white')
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

const getBorderColor = (buttonType?: string, value?: string) => {
  switch (buttonType) {
    case 'borderless':
      return getColor('transparent')
    case 'outlinedSecondary':
      return value || getColor('primary')
    case 'outlinedAuxiliary':
      return value || getColor('gray20')
    default:
      return value || getColor('primary')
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
  cursor: pointer;
  border: 1px;
  border-radius: 25px;
  font-family: ${getFont('robotoDefault')};
  text-transform: uppercase;
  padding: 5px 15px;
  font-size: 13px;
  margin: ${(props) => props.noMargin ? '0' : '0 15px'};

  border-width: ${(props) => getBorderWidth(props.typeSize)};
  border-style: ${(props) => getBorderStyle(props.buttonType)};
  border-color: ${(props) => getBorderColor(props.buttonType, props.borderColor)};
  color: ${(props) => getTextColor(props.buttonType, props.color)};
  background-color: ${(props) => backgroundColor(props.buttonType, props.backgroundColor)};
  height: ${(props) => getTypeSize(props.typeSize)};
  line-height: 1;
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

export const SmallWrapper = styled.div<ButtonProps>`
  width: 13px;
  height: 13px;
  ${(props) => {
    if (props.revertOrientation) {
      return props.icon ? 'margin-left: 9px' : 'margin-left: 10px'
    } else {
      return props.icon ? 'margin-right: 9px' : 'margin-right: 10px'
    }
  }};
`
