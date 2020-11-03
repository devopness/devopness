import styled from 'styled-components'

import { getColor, getFont } from '../../../app/helpers/theme'

interface CustomButton {
  backgroundColor?: string;
  color?: string;
  borderColor?: string;
}

interface StyledProps {
  noMargin?: boolean;
  typeSize?: string;
  buttonType?: string;
  custom?: CustomButton;
  icon?: boolean;
  alingEnd?: boolean;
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


export const WrapperButtons = styled.div<StyledProps>`
  display: flex;
  justify-content: ${(props) => props.alingEnd && 'flex-end'};
  align-items: center;

  width: 100%;
  height: 126px;
`

export const BaseButton = styled.button<StyledProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  border: 1px;
  border-radius: 25px;
  font-family: ${getFont('robotoDefault')};
  text-transform: uppercase;
  padding: 5px 15px;
  font-size: 13px;

  border-width: ${(props) => getBorderWidth(props.typeSize)};
  border-style: ${(props) => getBorderStyle(props.buttonType)};
  border-color: ${(props) => getBorderColor(props.buttonType, props.custom)};
  color: ${(props) => getTextColor(props.buttonType, props.custom)};
  background-color: ${(props) => backgroundColor(props.buttonType, props.custom)};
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

export const SmallWrapper = styled.div<StyledProps>`
  width: 13px;
  height: 13px;
  margin-right: ${(props) => props.icon ? '9px' : '10px'};
`
