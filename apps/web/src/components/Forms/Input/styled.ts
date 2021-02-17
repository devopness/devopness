import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'
import { removeBlueMark } from '../../../helpers/styles'

interface PropsStyled {
  disabled?: boolean;
  hasError?: boolean;
  type: string;
  removeArrows?: boolean
  publicStyle?: {
    fontStyleValue?: string;
    fontStylePlaceholder?: string;
  };
  readOnly?: boolean;
}

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  font-family: ${getFont('robotoDefault')};
  font-size: 16px;
  position: relative;
  ${removeBlueMark}
`

const InputTypeNumber = css`
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    opacity: 1;
  }
`

const InputTypeNumberRemoveArrows = css`
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  & {
    -moz-appearance: textfield;
  }
`

export const InputText = styled.input<PropsStyled>`


  max-width: 100%;
  width: 100%;
  height: 34px;
  border: 1px solid ${({ hasError }) => getColor(hasError ? 'error' : 'stroke')};
  background: ${({ hasError }) => getColor(hasError ? 'lightError' : 'grayBackground')};
  font-size: 13px;
  border-radius: 30px 30px;
  padding: 12px 15px;
  box-sizing: border-box;
  pointer-events: ${({ disabled }) => (disabled ? 'none' : 'all')};
  opacity: ${props => props.readOnly ? '0.5' : '1'};
  font-style: ${(props) => props.publicStyle?.fontStyleValue || 'normal'};
  color: ${getColor('secondary')};


  &:hover, &:focus {
    border-color: ${({ hasError }) => getColor(hasError ? 'error' : 'primary')};
    ${props => props.readOnly && `border: 1px solid ${getColor('stroke')}`}
  }
  &::placeholder {
    font-size: 13px;
    color: ${({ hasError }) => getColor(hasError ? 'gray50' : 'gray')};
    font-style: ${(props) => props.publicStyle?.fontStylePlaceholder || 'normal'};

  }
  ${(props) => {
    if (props?.type === 'number') {
      return props?.removeArrows ? InputTypeNumberRemoveArrows : InputTypeNumber
    }
  }
}

`
