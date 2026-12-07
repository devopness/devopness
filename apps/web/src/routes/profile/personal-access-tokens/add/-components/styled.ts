import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`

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

const StyledPre = styled.pre`
  display: block;
  background-color: ${getColor('gray.200')};
  padding: 1rem;
  border-radius: 6px;
  font-family: monospace;
  margin-top: 0.5rem;
  white-space: pre-wrap;
  word-break: break-all;
  overflow-wrap: break-word;
`

export { Img, GridButtons, CancelButton, ConfirmButton, StyledPre }
