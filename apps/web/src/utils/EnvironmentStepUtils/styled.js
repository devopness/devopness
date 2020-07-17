import styled from 'styled-components'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { getColor, getFont } from 'app/helpers/theme'

export const BoxList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`

export const BoxItem = styled.span`
  width: 100%;
  color: ${getColor('white')};
  letter-spacing: 0;
`

export const CircleText = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 20px;
  height: 20px;
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('stroke')};
  border-radius: 50%;
  cursor: pointer;
`

export const Grid = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${({ header }) => header ? '10px' : '100%'};
`

export const ErrorMessage = styled(ErrorMessageComponent)`
  font-family: ${getFont('robotoDefault')}
`
