import styled from 'styled-components'

export const ComponentContainer = styled.div`
  display:grid;
  grid-column: span 12;
`

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(12,1fr);
  grid-gap: 30px;
`
