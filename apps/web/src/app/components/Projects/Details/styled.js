import styled from 'styled-components'
import Text from 'app/components/core/Text'
import { getColor } from 'app/helpers/theme'

export const ComponentContainer = styled.div`
  grid-column: span 12;
  position:relative;
`

export const ZeroStateContainer = styled.div`
  grid-column: span 12;
  height:420px;
  border:1px solid ${getColor('stroke')};
  position:relative;
`
export const Section = styled.div`
  display:grid;
  grid-template-rows: 1fr;
  padding:0 30px;
  padding-top:42px;
`

export const Table = styled.div`
  grid-column: span 12;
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

export const TableContainer = styled.div`
  display: grid;
  width: 100%;
  padding-top: 1em;
  grid-template-columns: repeat(12, 1fr) ;
  grid-gap: 30px ;
  padding-top:42px;
  position: relative;
`

export const GridContainer = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: repeat(12, 1fr) ;
  grid-auto-rows: 252px;
  grid-gap: 30px ;

`
export const GridItem = styled.div`
  grid-column: span 3;
`
