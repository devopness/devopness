import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import { getColor } from 'app/helpers/theme'

import ButtonComponent from '../../components/Buttons'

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

export const Title = styled(CoreText)`
  font-size:13px;

  &:first-child {
    margin-right: 30px;
    color: #2E374E;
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
`

export const Button = styled(ButtonComponent)`
    &:first-child {
      margin: ${({ marginOnTheFirstBtn }) => marginOnTheFirstBtn ? '0px 15px' : '0px'};
    }

    margin: 0 15px;

    &:last-child {
    margin: 0px;
  }
`
