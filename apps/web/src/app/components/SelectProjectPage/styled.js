import styled from 'styled-components'
import Text from 'app/components/core/Text'
import { getColor } from 'app/helpers/theme'

export const ComponentContainer = styled.div`
  display:grid;
  grid-column: span 12;
  grid-template-rows: 42px 1fr;
  background: ${getColor('background')};
  padding:0 30px;
  padding-bottom: 42px;
`
export const TitleContainer = styled.div`
  height:100%;
  width:100%;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
`

export const Title = styled(Text)`
  &&{
    font-weight: bold;
    font-size: 16px;
    color: #2E374E;
  }
`

export const GridContainer = styled.div`
  display: grid;
  width: 100%;
  padding-top: 1em;
  grid-template-columns: repeat(6, 1fr) ;
  grid-auto-rows: 252px;
  grid-gap: 30px ;
  padding-top:42px;
`
