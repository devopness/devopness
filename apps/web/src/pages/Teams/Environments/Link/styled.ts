import styled from 'styled-components'

const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`
const CancelButton = styled.div`
  grid-column: 5 / 6;
  grid-row: 1 / 2;
`

const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`

export { GridButtons, CancelButton, ConfirmButton }
