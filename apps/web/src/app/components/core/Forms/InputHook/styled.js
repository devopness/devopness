import styled from 'styled-components'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { BsQuestionCircleFill } from '@react-icons/all-files/bs/BsQuestionCircleFill'

import {
  getColor,
  getPropsColor,
  getPropsBackground,
  getFont,
} from 'src/helpers/theme'
import { removeBlueMark } from 'src/helpers/styles'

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

export const InputText = styled.input`
  border: 1px solid ${({ hasError }) => getColor(!hasError ? 'stroke' : 'error')};
  background: ${({ hasError }) => getColor(!hasError ? 'grayBackground' : 'lightError')};
  font-size: 13px;
  border-radius: 30px 30px;
  padding: 12px 15px;
  box-sizing: border-box;
  height: 34px;

  &:hover, &:focus {
    border-color: ${({ hasError }) => !hasError ? getPropsBackground('primary') : 'error'};
  }

  &::placeholder {
    font-size: 13px;
    color: ${({ hasError }) => !hasError ? getPropsBackground('gray') : '#9198A5'};
  }
`

export const ErrorMessage = styled(ErrorMessageComponent)`
  position: absolute;
  bottom: -20px;
`

export const FlexBox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`

export const QuestionIcon = styled(BsQuestionCircleFill)`
  fill: #ABB4C5;
  width: 13px;
  height: 13px;
  transition: fill 0.2s ease-out;

  &:hover {
    fill: #2E374E;
  }
`
