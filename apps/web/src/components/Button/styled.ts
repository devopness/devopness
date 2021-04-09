import styled, { css } from 'styled-components'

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
  ${({
    typeSize,
    noMargin,
    buttonType,
    revertOrientation,
    color,
    borderColor,
    backgroundColor: bgColor,
  }) => css`
    display: flex;
    justify-content: center;
    align-items: center;
    ${revertOrientation && 'flex-direction: row-reverse;'}
    height: ${getTypeSize(typeSize)};
    line-height: 1;
    font-family: ${getFont('robotoDefault')};
    font-size: 13px;
    text-transform: uppercase;
    cursor: pointer;
    padding: 5px 15px;
    margin: ${noMargin ? '0' : '0 15px'};
    border: 1px;
    border-radius: 25px;
    border-width: ${getBorderWidth(typeSize)};
    border-style: ${getBorderStyle(buttonType)};
    border-color: ${borderColor || getBorderColor(buttonType)};
    color: ${color || getTextColor(buttonType)};
    background-color: ${bgColor || backgroundColor(buttonType)};
    transition: filter 0.3s;

    &:hover:enabled {
      filter: brightness(75%);
    }

    &:disabled {
      opacity: 0.5;
      cursor: initial;
      cursor: not-allowed;
    }
    
    user-select: none;
  `}
`

export const ContentLoading = styled.div<ButtonProps>`
  ${({ revertOrientation }) => css`
    width: 13px;
    height: 13px;

    ${revertOrientation ? 'margin-left: 10px' : 'margin-right: 10px'}
  `}
`

export const ContentIcon = styled.div<ButtonProps>`
  ${({ revertOrientation }) => css`
    width: 13px;
    height: 13px;

    ${revertOrientation ? 'margin-left: 9px' : 'margin-right: 9px'}
  `}
`
