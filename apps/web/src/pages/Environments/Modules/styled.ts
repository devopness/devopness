import styled from 'styled-components'

export const ComponentContainer = styled.div`
  grid-column: span 12;
  position:relative;
`

export const Section = styled.div`
  display:flex;
  align-items: center;
  justify-content: center;
  padding:0 30px;
  padding-top:42px;
`

export const GridContainer = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fill ,minmax(250px, 1fr));
  grid-auto-rows: 105px;
  grid-gap: 42px 30px ;
  padding-bottom: 42px;
`

export const GridItem = styled.div`
  grid-column: span 3;
`
