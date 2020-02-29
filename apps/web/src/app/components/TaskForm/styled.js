import styled from 'styled-components'

import CoreButton from 'app/components/core/Button'

import { getColor, getFont } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
  &&&{
    max-width:220px;
  }
`
export const Container = styled.div`
  padding-top:42px;
  display: grid;
  grid-template-columns: repeat(12 , 1fr);
  grid-gap:30px;
`
export const FormContainer = styled.div`
  font-family: ${getFont()};
  width: 100%;
  border-radius: 30px;
  padding-top:42px;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('white')};
  grid-column: 4 / 10; 
  display:grid;
  grid-template-columns: repeat(6 , 1fr);
`

export const Form = styled.form`
  grid-column: 2 / 6; 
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
