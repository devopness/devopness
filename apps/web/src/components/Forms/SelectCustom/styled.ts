import styled, { css } from 'styled-components'
import Select from 'react-select'

import { getColor, getFont } from 'src/helpers/theme'
import { removeBlueMark } from 'src/helpers/styles'

interface PropsStyled {
  optionSelected?: boolean
  hasError?: boolean
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  isDisabled?: boolean
  readOnly?: boolean
}

export const ReactSelect = styled(Select)`
  ${({ isDisabled, readOnly, hasError, publicStyle }: PropsStyled) => css`
    font-family: ${getFont('robotoDefault')};
    opacity: ${isDisabled || readOnly ? '0.5' : '1'};

    .devopness__control,
    > div {
      min-height: 34px;
      border-radius: 16px 16px;
      height: 46px;
      overflow: hidden;
      padding: 0 9px;
      font-size: 13px;
      color: ${getColor('primary')};
      background: ${getColor(hasError ? 'lightError' : 'grayBackground')};
      font-style: ${publicStyle?.fontStyleValue || 'normal'};
      border: 1px solid;
      border-color: ${getColor(hasError ? 'error' : 'stroke')};
      cursor: ${isDisabled || readOnly ? 'normal' : 'pointer'};

      &--is-focused,
      &:hover {
        border-color: ${getColor(hasError ? 'error' : 'primary')};
      }
    }

    .devopness__single-value {
      color: ${getColor('secondary')};
    }

    .devopness__control {
      box-shadow: none;

      &--menu-is-open {
        border-radius: 20px 20px 0 0;
        box-shadow: none;
      }
    }

    .devopness__option {
      color: ${getColor('tailwind.gray.600')};
      height: 46px;

      &--is-selected,
      &--is-focused {
        background-color: ${getColor('primary')};
        color: ${getColor('white')};
      }
      &--is-focused {
        background-color: ${getColor('purple')};
        color: ${getColor('white')};
      }
    }

    .devopness__menu {
      height: 110px;
      border-radius: 0 0 20px 20px;
      padding: 0;
      margin: 0;
      margin-top: -2px;
      border: 1px solid;
      border-color: ${getColor(hasError ? 'error' : 'primary')};
      border-top: 0px;
      box-shadow: none;
      box-sizing: border-box;

      &:hover {
        border-top: 0px;
      }
    }
    .devopness__dropdown-indicator {
      ${readOnly || isDisabled ? `color: ${getColor('gray20')}` : ''};
      &--is-focused,
      &:hover {
        ${readOnly || isDisabled ? `color: ${getColor('gray20')}` : ''};
      }
    }

    &&& input {
      ${removeBlueMark};
    }
  `}
`

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  font-family: ${getFont('robotoDefault')};
  text-align: left;
  font-size: 16px;
  position: relative;
  ${removeBlueMark}
`
