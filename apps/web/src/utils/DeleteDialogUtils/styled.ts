import styled from 'styled-components'
import { getColor, getFont } from '../../helpers/theme'

export const MenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background-color: ${getColor('white')};
`
export const MenuOption = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 2em;
  padding: 0.5em 2em;
  border-bottom: 1px solid ${getColor('stroke')};
  font-family: ${getFont('robotoDefault')};
  cursor: pointer;
  &:last-child {
    border-bottom: unset;
  }
  &:hover {
    background-color: ${getColor('lightHighlight')};
  }
`

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
`
