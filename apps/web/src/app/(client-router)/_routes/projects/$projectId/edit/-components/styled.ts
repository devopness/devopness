import styled from 'styled-components'

export const ComponentContainer = styled.div`
  display: grid;
  grid-column: span 12;
`

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-gap: 30px;
`
export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const CancelButton = styled.div`
  grid-column: 5 / 6;
  grid-row: 1 / 2;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`
