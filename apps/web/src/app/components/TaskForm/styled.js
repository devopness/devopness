import styled from 'styled-components'
import { getColor, getFont } from 'app/helpers/theme'

export const Container = styled.div`
  display: flex;
  justify-content:space-around;
  border : 4px dotted green;
  padding: 30px 15%;
`
export const Form = styled.form`
  font-family: ${getFont()};
  background-color: ${getColor('white')};
  border: 4px dotted blue;
  width: 100%;
  border-radius: 10px;
  padding:  15%;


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
  padding: 15px 0px;
`
