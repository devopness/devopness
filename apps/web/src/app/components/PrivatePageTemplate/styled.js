import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(12,1fr);
  grid-gap: 30px;
  min-height: calc(100vh - 65px);
`

export const SignatureContainer = styled.div`
  grid-column: span 12;
  height: 63px;
`
export const NavbarGrid = styled.div`
  z-index: 2;
  align-items: center;
  border-bottom: 1px solid ${getColor('stroke')};
  padding: 0 2em;
  position: sticky;
  top: 0px;
  height: 63px;
  background-color: ${getColor('white')};
`
