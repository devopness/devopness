import styled from 'styled-components'

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const BackButton = styled.div`
  grid-column: 5 / 6;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
`
