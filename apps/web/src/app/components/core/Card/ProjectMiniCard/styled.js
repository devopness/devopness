import styled from 'styled-components'

import BaseCard from 'app/components/core/Card/BaseCard'

import { getColor } from 'app/helpers/theme'

export const MiniCard = styled(BaseCard)`
  height: 252px;
  width: 100%;
  display:grid;
  background-color:${getColor('white')};
  border:1px solid ${getColor('stroke')};
  padding: 0px;
  position:relative;
  ${props => props.title &&
    `
    &:hover{
      box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.3);
    }
  `
}
`
