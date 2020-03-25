import styled from 'styled-components'
import Text from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

export const Button = styled(CoreButton)`
  min-width: fit-content;
  padding: 0em 2em;
`
export const ComponentContainer = styled.div`
  grid-column: span 12;
 
  padding-bottom: 42px;
`

export const Section = styled.div`
  display:grid;
  grid-template-rows: 42px 1fr;
  padding:0 30px;
`

export const Table = styled.div`
  grid-column: span 12;
`

export const SummaryHeader = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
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
  padding-top: 1em;
  grid-template-columns: repeat(12, 1fr) ;
  grid-auto-rows: 252px;
  grid-gap: 30px ;
  padding-top:42px;

`
export const GridItem = styled.div`
  grid-column: span 3;
`
