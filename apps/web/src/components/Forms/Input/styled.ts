import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../app/helpers/theme'
import { removeBlueMark } from '../../../app/helpers/styles'

interface PropsStyled {
  disabled: boolean;
  type: string;
  hasError: boolean;
}

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  font-family: ${getFont('robotoDefault')};
  font-size: 16px;
  position: relative;
  min-height: 53px;
  ${removeBlueMark}
`

const InputTypeNumber = css`
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    opacity: 1;
  }
`

export const InputText = styled.input<PropsStyled>`
  border: 1px solid ${({ hasError }) => getColor(hasError ? 'error' : 'stroke')};
  background: ${({ hasError }) => getColor(hasError ? 'lightError' : 'grayBackground')};
  font-size: 13px;
  border-radius: 30px 30px;
  padding: 12px 15px;
  box-sizing: border-box;
  height: 34px;
  pointer-events: ${({ disabled }) => (disabled ? 'none' : 'all')};
  ${({ type }) => (type === 'number') && InputTypeNumber}

  &:hover, &:focus {
    border-color: ${({ hasError }) => getColor(hasError ? 'error' : 'primary')};
  }

  &::placeholder {
    font-size: 13px;
    color: ${({ hasError }) => getColor(hasError ? 'gray50' : 'gray')};
  }

`
