import styled from 'styled-components'

import { BsQuestionCircleFill } from 'react-icons/bs'

import { getColor, getFont } from 'app/helpers/theme'

export const LabelElement = styled.label`
  color: ${getColor('secondary')};
  padding: 10px 10px 10px 0px;
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
`

export const FlexBox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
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
