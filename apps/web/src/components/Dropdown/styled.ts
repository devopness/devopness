import styled from 'styled-components'
import { getColor, getFont } from '../../app/helpers/theme'

export const Container = styled.div`
  display: flex;
  justify-content: start;
`

export const MenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background-color: ${getColor('white')};
`

export const MenuOption = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  grid-column-gap: 5px;
  justify-content: start;
  align-items: center;
  border-bottom: 1px solid ${getColor('stroke')};
  font-family: ${getFont('robotoDefault')};
  cursor: pointer;

  height: 42px;
  padding: 0em 1em;
  border-radius: 8px 8px 0px 0px ;

  &:last-child{
    border-bottom: none;
    border-radius: 0px 0px 8px 8px ;

  }
  &:hover{
    background-color: ${getColor('background')}
  }
`

export const Text = styled.p`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: bold;
  font-size: 14px;
  color: ${getColor('gray40')};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: auto 230px auto;
`

export const Wrapper = styled.div`
  grid-column: 2 / 3;
`
