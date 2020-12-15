import styled from 'styled-components'

import { getColor } from '../../app/helpers/theme'
import currentRoute from '../../app/helpers/currentRoute'

interface StyledProps {
  primaryColor?: string;
  secondaryColor?: string;
}

export const Container = styled.div<StyledProps>`
  display: flex;
  max-width: 100%;
  height: 63px;
  border-bottom: 1px solid;
  border-color: ${props => props.primaryColor ? props.primaryColor : currentRoute().stroke};
  background-color: ${props => props.secondaryColor ? props.secondaryColor : currentRoute().background};
  position: relative;
`
