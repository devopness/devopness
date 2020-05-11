import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'
import currentRoute from 'app/helpers/currentRoute'

export const Container = styled.div`
  height: 63px;
  display: flex;
  grid-gap: 30px;
  border-bottom: 1px solid ${getColor('stroke')};
  border-color: ${props => props.stroke ? props.stroke : currentRoute(props.color).stroke};
  background-color: ${props => props.background ? props.background : currentRoute(props.color).background};
  padding-left: -50px;

  a {
    text-decoration: none;
  }
`
