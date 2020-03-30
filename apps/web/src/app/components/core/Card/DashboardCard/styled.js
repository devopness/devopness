import styled from 'styled-components'

import BaseCard from 'app/components/core/Card/BaseCard'
import Text from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const MiniCard = styled(BaseCard)`
  height: 252px;
  width: 100%;
  display:grid;
  grid-template-rows: 50px 152px 50px;
  background-color:${getColor('white')};
  border:1px solid ${getColor('stroke')};
  padding: 0px;
  position:relative;
  
  & a{
    text-decoration: none;
  }
`

export const Link = styled.div`
  cursor: pointer;
`
export const ActionContainer = styled.div`
  display: flex;
  justify-content:space-between;
  display:flex;
  align-items:center;
  border-top:1px solid ${getColor('stroke')};
  padding:15px;
`

export const TitleContainer = styled.div`
  display: flex;
  padding-top:15px;
  padding-left:15px;
`

export const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 0px 15px;
  max-width:100%;
  max-height:100%;
  box-sizing:border-box;
`

export const Title = styled(Text)`
  &&{
    font-weight: bold;
    font-size: 16px;
    text-transform: uppercase;
  }
`

export const ActionText = styled(Text)`
  &&{
    font-size: 13px;
    color: ${getColor('primary')};
    text-transform: uppercase;
    font-weight: 500;
  }
`

export const ActionButtonContainer = styled.div`
  height:30px;
  width:30px;
  border:1px solid ${getColor('primary')};
  border-radius:50%;
  display:flex;
  justify-content:center;
  align-items:center;
`
export const ActionButton = styled(Text)`
  && {
    font-size: 24px;
    color: ${getColor('primary')};
  }
`
