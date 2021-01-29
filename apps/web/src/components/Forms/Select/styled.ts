import styled, { css } from 'styled-components'
import Select from 'react-select'

import { getColor, getFont } from '../../../app/helpers/theme'
import { removeBlueMark } from '../../../app/helpers/styles'

interface PropsStyled {
  optionSelected?: boolean;
  isDisabled?: boolean;
  hasError?: boolean;
  publicStyle?: {
    fontStyleValue?: string;
    fontStylePlaceholder?: string;
  };
  isCreateLink?: boolean;
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  max-width: calc(100% - 16px);
  white-space: nowrap;
  overflow: hidden;
`

export const ReactSelect = styled(Select)`
  font-family: ${getFont('robotoDefault')};
  opacity: ${(props: PropsStyled) => props.isDisabled ? '0.5' : '1'};

  .devopness__control, > div {
    min-height: 34px;
    border-radius: 20px 20px;
    overflow: hidden;
    padding: 0 9px;
    cursor: pointer;
    font-size: 13px;
    color: ${getColor('primary')};
    background: ${(props: PropsStyled) => getColor(props?.hasError ? 'lightError' : 'grayBackground')};
    border: 1px solid ${(props: PropsStyled) => getColor(props?.hasError ? 'error' : 'stroke')};
    font-style: ${(props: PropsStyled) => props.publicStyle?.fontStyleValue || 'normal'};

    &--is-focused,&:hover {
      border-color: ${(props: PropsStyled) => getColor(props?.hasError ? 'error' : 'primary')};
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
    padding: 0;

    &--is-selected, &--is-focused {
      background-color: ${getColor('primary')};
      color: ${getColor('white')};
    }
    &--is-focused {
      background-color: ${getColor('purple')};
      color: ${getColor('white')};
    }
  }

  .devopness__menu {
    border-radius: 0 0 20px 20px;
    padding: 0;
    margin: 0;
    margin-top: -2px;
    border-color: ${(props: PropsStyled) => getColor(!props?.hasError ? 'primary' : 'error')};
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

export const OptionSelected = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  font-size: 13px;
  min-width: 0;
  color: ${getColor('gray40')};

  ${ellipsisStyle}
`
export const OptionSelectedLabel = styled.span`
`
const createLinkIcon = css`
  color: ${getColor('gray50')};
`

export const Icon = styled.span<PropsStyled>`
  font-size: 20px;
  line-height: 0;
  margin-left: ${(props: PropsStyled) => !props?.optionSelected ? '6px' : '0'};
  margin-right: ${(props: PropsStyled) => props?.optionSelected ? '6px' : '0'};
  ${props => props.isCreateLink && createLinkIcon};
`

const createLink = css`
  justify-content: center;
  border-top: 1px solid ${getColor('stroke')};
  font-weight: bold;
`
const defaultValue = css`
  justify-content: flex-start;
  padding-left: 15px;
`

export const OptionValue = styled.div<PropsStyled>`
  display: flex;
  align-items: center;
  height: 100%;
  color: ${getColor('secondary')};
  ${props => props.isCreateLink ? createLink : defaultValue};

  &:hover {
    color: ${getColor('white')};
  }

  &:hover ${Icon}{
    color: ${getColor('white')};
  }
`

export const OptionLabel = styled.span`
  padding-left: 6px;
  ${ellipsisStyle}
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
