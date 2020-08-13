import styled from 'styled-components'
import Select from 'react-select'

import {
  getColor,
  getFont,
  getPropsColor
} from '../../../app/helpers/theme'
import { removeBlueMark } from '../../../app/helpers/styles'

interface PropsStyled {
  optionSelected?: boolean
}

export const ReactSelect = styled(Select)`
  font-family: ${getFont('robotoDefault')};

  .devopness__control, > div {
    min-height: 34px;
    border-radius: 20px 20px;
    overflow: hidden;
    padding: 0 9px;
    cursor: pointer;
    font-size: 13px;

    /* Adapt the colors based on primary prop */
    color: ${getPropsColor()};
    background: ${({ hasError }) => getColor(hasError ? 'lightError' : 'grayBackground')};
    border: 1px solid ${({ hasError }) => getColor(hasError ? 'error' : 'stroke')};

    &--is-focused,&:hover {
      border-color: ${({ hasError }) => getColor(hasError ? 'error' : 'primary')};
      box-shadow: none;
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
    color: ${getColor('gray40')};
    height: 34px;

    &--is-selected, &--is-focused {
      background-color: ${getPropsColor()};
      color: ${getColor('white')};
    }
    &--is-focused {
      background-color: rgba(120, 110, 253, 0.6);
      color: ${getColor('white')};
    }
  }

  .devopness__menu {
    border-radius: 0 0 20px 20px;
    padding: 0;
    margin: 0;
    margin-top: -2px;
    border-color: ${({ hasError }) => getColor(!hasError ? 'primary' : 'error')};
    border-top: none;
    box-shadow: none;
  }

  &&& input {
    ${removeBlueMark};
  }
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

export const Label = styled.label`
  color: ${getPropsColor('secondary')};
  padding: 14px 0 10px;
  font-size: 13px;
`

export const OptionSelected = styled.div`
  display: flex;
  align-items: center;
  font-size: 13px;

  color: ${getColor('gray40')};
`

export const OptionSelectedLabel = styled.span``

export const OptionValue = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  &:hover {
    color: ${getColor('white')};
  }
`

export const Icon = styled.span<PropsStyled>`
  font-size: 20px;
  line-height: 0;
  margin-left: ${({ optionSelected }) => !optionSelected && '6px'};
  margin-right: ${({ optionSelected }) => optionSelected && '6px'};
`

export const OptionLabel = styled.span`
  padding-left: 6px;
`

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 120px;
`

export const BoxLoader = styled.div`
  width: 50px;
  height: 50px;
`

export const NoOption = styled.div`
  color: ${getColor('gray40')};
`
