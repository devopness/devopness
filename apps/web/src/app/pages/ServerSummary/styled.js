import styled from 'styled-components'

import Text from 'app/components/core/Text'

export const Header = styled.div`
  padding-top:42px;
  width: 100%;
  display: flex;
  justify-content: space-between;
`

export const Body = styled.div`
`

export const SummaryHeader = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`

export const ComponentContainer = styled.div`
  display:grid;
  grid-column: span 12;
  grid-template-rows: 84px 1fr;
  padding: 0px  30px;
`

export const Title = styled(Text)`
  &&{
    font-weight: bold;
    font-size: 16px;
    color: #2E374E;
  }
`
