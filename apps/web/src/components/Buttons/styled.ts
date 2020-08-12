import styled from 'styled-components'

import { getColor, getFont } from '../../app/helpers/theme'

interface CustomButton {
  backgroundColor?: string;
  color?: string;
  borderColor?: string;
}

interface StyledProps {
  revertOrientation?: boolean;
  noMargin?: boolean;
  typeSize?: string;
  buttonType?: string;
  custom?: CustomButton;
  icon?: boolean;
}

const backgroundColor = (buttonType?: string, custom?: CustomButton) => {
  switch (buttonType) {
    case 'borderless':
      return 'transparent'
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return custom?.backgroundColor || getColor('white')
    default:
      return custom?.backgroundColor || getColor('primary')
  }
}

const getTextColor = (buttonType?: string, custom?: CustomButton) => {
  switch (buttonType) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return custom?.color || getColor('primary')
    default:
      return custom?.color || getColor('white')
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

const getBorderColor = (buttonType?: string, custom?: CustomButton) => {
  switch (buttonType) {
    case 'borderless':
      return ''
    case 'outlinedSecondary':
      return custom?.borderColor || getColor('primary')
    case 'outlinedAuxiliary':
      return custom?.borderColor || getColor('gray20')
    default:
      return custom?.borderColor || getColor('primary')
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

export const BaseButton = styled.button<StyledProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  ${(props) => props.revertOrientation && 'flex-direction: row-reverse;'}

  cursor: pointer;
  outline: none;
  border: 1px;
  border-radius: 25px;
  font-family: ${getFont('robotoDefault')};
  text-transform: uppercase;
  padding: 5px 15px;
  font-size: 13px;
  margin: ${(props) => props.noMargin ? '0' : '0 15px'};

  border-width: ${(props) => getBorderWidth(props.typeSize)};
  border-style: ${(props) => getBorderStyle(props.buttonType)};
  border-color: ${(props) => getBorderColor(props.buttonType, props.custom)};
  color: ${(props) => getTextColor(props.buttonType, props.custom)};
  background-color: ${(props) => backgroundColor(props.buttonType, props.custom)};
  height: ${(props) => getTypeSize(props.typeSize)};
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

export const SmallWrapper = styled.div<StyledProps>`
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
