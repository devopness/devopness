import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

export const GridContainer = styled.div`
  display:grid;
  grid-template-columns:repeat(12,1fr);
  grid-gap:30px;
  padding:0 30px;

`

export const ContentGrid = styled.div`
  grid-column: 5 / span 4;
  padding-top: 6em;
`
export const NavbarGrid = styled.div`
  z-index: 2;
  border-bottom: 1px solid ${getColor('stroke')};
  padding:0 2em;
  position:sticky;
  top:0px;
  height:63px;
  background-color: ${getColor('white')}
`
