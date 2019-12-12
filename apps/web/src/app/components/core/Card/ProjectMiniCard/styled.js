import styled from 'styled-components'

import BaseCard from 'app/components/core/Card/BaseCard'

import { getColor } from 'app/helpers/theme'

export const MiniCard = styled(BaseCard)`
  height: 252px;
  width: 100%;
  display:grid;
  grid-template-rows:1fr min-content 0px;
  background-color:${getColor('white')};
  border:1px solid ${getColor('stroke')};
  padding: 0px;
  position:relative;
  ${props => props.title &&
    `
    &:hover{
      box-shadow: 0 10px 10px #0005;
      div:first-child {
        filter: grayscale(.8) blur(1px);
      }
      button{
        display:block;
      }
    }
  `
}
`
