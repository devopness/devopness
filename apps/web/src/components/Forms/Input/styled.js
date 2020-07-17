import styled, { css } from 'styled-components'

import {
  getColor,
  getPropsBackground,
  getFont,
} from 'app/helpers/theme'
import { removeBlueMark } from 'app/helpers/styles'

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

export const InputText = styled.input`
  border: 1px solid ${({ hasError }) => getColor(!hasError ? 'stroke' : 'error')};
  background: ${({ hasError }) => getColor(!hasError ? 'grayBackground' : 'lightError')};
  font-size: 13px;
  border-radius: 30px 30px;
  padding: 12px 15px;
  box-sizing: border-box;
  height: 34px;
  ${(props) => (props.type === 'number') && InputTypeNumber}

  &:hover, &:focus {
    border-color: ${({ hasError }) => !hasError ? getPropsBackground('primary') : 'error'};
  }

  &::placeholder {
    font-size: 13px;
    color: ${({ hasError }) => !hasError ? getPropsBackground('gray') : '#9198A5'};
  }

`
