import styled from 'styled-components'
import CoreText from '../../app/components/core/Text'
import { getColor, getPropsColor, getFont } from '../../app/helpers/theme'

export const Container = styled.div`
  display: grid;
  grid-template-columns: auto auto auto;
  align-items: center;

  width: 100%;
  height: 42px;
  z-index: 998;
  top: 107px;
  box-sizing: border-box;
  position: sticky;
  padding: 0 30px;
  background-color: ${getColor('white')};
  border-bottom: 1px solid ${getColor('stroke')};
`

export const Titles = styled.div`
  grid-column: 1 / 2;

  display: flex;
  align-items: center;
`

export const Title = styled.span`
  color: ${getPropsColor('secondaryVariant')};
  font-family: ${getFont('robotoDefault')};
  font-size:13px;

  &:first-child {
    margin-right: 30px;
    color: ${getColor('gray40')};
    font-size:14px;
    font-weight: bold;
  }
`

export const Buttons = styled.div`
  grid-column: 3 / 4;

  height: 42px;
  display: flex;
  justify-content: flex-end;
  align-items: center;

  > button {
    &:last-child {
      margin: 0px;
      margin-left: 15px;
    }
    margin-left: 15px;
  }
`
