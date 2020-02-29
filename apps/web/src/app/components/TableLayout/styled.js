import styled from 'styled-components'

import Text from 'app/components/core/Text'

export const Container = styled.div`
  grid-column: span 12;
  padding: 30px;
`
export const Title = styled(Text)`
  &&{
    font-weight: bold;
    font-size: 16px;
    color: #2E374E;
  }
`
export const SummaryHeader = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding:30px 0px;
`
