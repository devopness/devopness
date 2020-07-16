import styled from 'styled-components'

import CoreButton from 'app/components/core/Button'
import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { getColor, getFont } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
  &&&{
    max-width:220px;
  }
`

export const Header = styled.h1`
  text-align: center;
  font-family: inherit;
  margin-bottom: 50px;
`

export const SubText = styled.p`
  text-align: center;
  font-family: inherit;
  margin-bottom: 25px;
`

export const PurpleText = styled.span`
  text-align: center;
  font-family: inherit;
  margin-bottom: 25px;
  color: ${getColor('primary')};
`

export const ControlContainer = styled.div`
  display:grid;
  grid-template-columns:1fr 1fr;
  grid-gap:15px;
  padding: 42px 0px;
  justify-items:center;
`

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
