import styled from 'styled-components'
import Grid from '@material-ui/core/Grid'

import { getColor } from 'app/helpers/theme'

export const ContentGrid = styled(Grid)`
  border-top:2px solid ${getColor('stroke')};
  padding-top:6em;
`
export const NavbarGrid = styled(Grid)`
  padding:0 2em;
  
`
