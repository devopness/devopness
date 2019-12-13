import styled from 'styled-components'

import BaseCard from 'app/components/core/Card/BaseCard'

import { getColor, getOpacity } from 'app/helpers/theme'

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
        filter: blur(1px);
        background-color: ${getOpacity('#2e364e', 0.8)};
        opacity: 0.8;
      }
      button{
        display:block;
      }
    }
  `
}
`
