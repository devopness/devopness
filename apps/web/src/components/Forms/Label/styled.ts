import styled from 'styled-components'

import { BsQuestionCircleFill } from '@react-icons/all-files/bs/BsQuestionCircleFill'

import { getColor, getFont } from 'src/helpers/theme'

export const LabelElement = styled.label`
  color: ${getColor('tailwind.blue.950')};
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  padding-bottom: 10px;
  padding-right: 10px;

  & > strong {
    font-weight: bold;
  }
`

export const ContentFlex = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  height: 42px;
`

export const QuestionIcon = styled(BsQuestionCircleFill)`
  fill: ${getColor('tailwind.gray.375')};
  width: 12px;
  height: 12px;
  transition: fill 0.2s ease-out;
  cursor: pointer;
  padding-bottom: 8px;

  &:hover {
    fill: ${getColor('tailwind.gray.600')};
  }
`
