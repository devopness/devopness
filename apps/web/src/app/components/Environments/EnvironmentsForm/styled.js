import styled from 'styled-components'

import CoreButton from 'app/components/core/Button'
import { getColor, getBgColor } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
  ${(props) => props.createLoading && `
    border-color: ${getColor('secondaryVariant')};
    background: ${getBgColor('background')};
    color: ${getColor('secondaryVariant')};
    cursor: not-allowed;
    pointer-events: none;
    transition: 0.5s;
  `}

  display: flex;
  justify-content: center;
  width: 100%;
  &:hover, &:focus {
    background-color: ${(props) => props.createLoading ? getBgColor('background') : getBgColor('secondary')};
    color: ${(props) => props.createLoading ? getColor('secondaryVariant') : getColor('white')};
    border: ${(props) => props.createLoading ? `1px solid ${getColor('secondaryVariant')}` : 0};
    transition: 0.5s;
  }
`

export const Header = styled.h1`
  text-align: center;
  font-family: inherit;
  margin-bottom: 50px;
  color: ${getColor('secondary')};
`

export const SubText = styled.p`
  text-align: justify;
  font-size: 14px;
  font-family: inherit;
  margin-bottom: 25px;
  color: ${getColor('secondary')};
`

export const ControlContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 15px;
  padding:  40px 0px;
  justify-items: center;
`

export const DotWrapper = styled.div`
  display: flex;
  align-items: flex-end;
  height: 20px;
`

export const Dot = styled.div`
  background-color: #FFF;
  border: 1px solid #8080805e;
  border-radius: 50%;
  width: 5px;
  height: 5px;
  margin: 0 2px;

  /* Animation area */
  @keyframes bounceAnimation {
    0% { margin-bottom: 0; }
    50% { margin-bottom: 5px }
    100% { margin-bottom: 0 }
  }
  animation: bounceAnimation 0.5s linear infinite;
  animation-delay: ${props => props.delay};
`
