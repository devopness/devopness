import styled from 'styled-components'

import { getColor, getFont } from 'app/helpers/theme'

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

export const Content = styled.div`
  grid-column: 2 / 6; 
`
