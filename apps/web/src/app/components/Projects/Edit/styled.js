import styled from 'styled-components'

export const ComponentContainer = styled.div`
  display:grid;
  grid-column: span 12;
  padding:0 30px;
  padding-bottom: 42px;
`

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(12,1fr);
  grid-gap: 30px;
  padding-top:30px;
`
