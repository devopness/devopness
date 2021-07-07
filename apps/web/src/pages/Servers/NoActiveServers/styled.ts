import styled from 'styled-components'

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  height: auto;
`

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`
