import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(12 , 1fr);
  grid-gap:30px;
  padding: 0px 30px;
  padding-top:42px;
`
export const FormContainer = styled.div`
  font-family: ${getFont()};
  width: 100%;
  border-radius: 30px;
  padding-top:42px;
  border: 1px solid ${getColor('slate.300')};
  background-color: ${getColor('white')};
  grid-column: 4 / 10;
  display:grid;
  grid-template-columns: repeat(6 , 1fr);
`

export const Content = styled.div`
  grid-column: 2 / 6;
`
