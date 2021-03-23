import styled, { css } from 'styled-components'
import Select from 'react-select'

import { getColor, getFont } from '../../../helpers/theme'
import { removeBlueMark } from '../../../helpers/styles'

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

const ellipsisStyle = css`
  text-overflow: ellipsis;
  max-width: calc(100% - 16px);
  white-space: nowrap;
  overflow: hidden;
`

const handleReactSelectBorderColor = (
  readOnly?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  if (readOnly || disabled) {
    return `border: 1px solid ${getColor('gray20')}`
  }
  const colorName = hasError ? 'error' : 'primary'
  return `border: 1px solid ${getColor(colorName)}`
}

export const ReactSelect = styled(Select)`
  font-family: ${getFont('robotoDefault')};
  opacity: ${(props: PropsStyled) =>
    props.isDisabled || props.readOnly ? '0.5' : '1'};

  .devopness__control,
  > div {
    min-height: 34px;
    border-radius: 16px 16px;
    height: 46px;
    overflow: hidden;
    padding: 0 9px;
    font-size: 13px;
    color: ${getColor('primary')};
    background: ${(props: PropsStyled) =>
      getColor(props.hasError ? 'lightError' : 'grayBackground')};
    font-style: ${(props: PropsStyled) =>
      props.publicStyle?.fontStyleValue || 'normal'};
    border: 1px solid
      ${(props: PropsStyled) => getColor(props.hasError ? 'error' : 'stroke')};
    cursor: ${(props: PropsStyled) =>
      props.isDisabled || props.readOnly ? 'normal' : 'pointer'};

    &--is-focused,
    &:hover {
      ${(props: PropsStyled) =>
        handleReactSelectBorderColor(
          props.readOnly,
          props.isDisabled,
          props.hasError
        )};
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
    border-color: ${(props: PropsStyled) =>
      getColor(props.hasError ? 'error' : 'primary')};
    border-top: none;
    box-shadow: none;
    box-sizing: border-box;
  }

  .devopness__dropdown-indicator {
    ${(props: PropsStyled) =>
      props.readOnly || props.isDisabled ? `color: ${getColor('gray20')}` : ''};

    &--is-focused,
    &:hover {
      ${(props: PropsStyled) =>
        props.readOnly || props.isDisabled
          ? `color: ${getColor('gray20')}`
          : ''};
    }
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

export const OptionSelected = styled.div`
  display: grid;
  grid-template-rows: auto auto;
  align-items: center;
  font-size: 13px;
  min-width: 0;
  color: ${getColor('gray40')};

  ${ellipsisStyle}
`
export const OptionValue = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`

export const OptionLabel = styled.span`
  padding-left: 6px;
  padding-right: 15px;
  ${ellipsisStyle}
`
export const OptionLabelBranch = styled.span`
  padding-left: 6px;
  font-weight: 500;
  padding-right: 15px;
  ${ellipsisStyle}
`

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100px;
`

export const BoxLoader = styled.div`
  margin-top: 30px;
  width: 50px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const NoOption = styled.div`
  color: ${getColor('gray40')};
`
