import styled from 'styled-components'
import { BubbleLoader } from 'react-css-loaders'

import CoreButton from '../../../app/components/core/Button'
import { getColor, getBgColor } from '../../../app/helpers/theme'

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

export const BubbleLoaders = styled(BubbleLoader)`
  &&& {
    margin: 0;
    margin-left: 12px;
    color: ${getColor('secondaryVariant')}
  }
`

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const CancelButton = styled.div`
  grid-column: 5 / 6;
  grid-row: 1 / 2;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`
