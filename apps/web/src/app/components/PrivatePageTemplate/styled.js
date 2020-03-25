import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

export const GridContainer = styled.div`
  min-height: calc(100vh - 170px);
  background: ${props => props.whiteBg ? getColor('white') : getColor('background')};
`

export const MenuViewContainer = styled.div`
  display:flex ;
  flex-direction:column;
`
export const NavbarGrid = styled.div`
  z-index: 999;
  align-items: center;
  border-bottom: 1px solid ${getColor('stroke')};
  padding: 0 2em;
  position: sticky;
  top: 0px;
  height: 63px;
  background-color: ${getColor('white')};
`
