import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  height: 63px;
  display: flex;
  grid-gap: 30px;
  border-bottom: 1px solid ${getColor('stroke')};
  padding-left:-50px;
    
  & a{
    text-decoration: none;
  }
`
