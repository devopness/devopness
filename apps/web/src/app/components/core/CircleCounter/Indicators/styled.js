import styled from 'styled-components'

import Text from 'app/components/core/Text'

export const ColorIndicator = styled.div`
  width:10px;
  height:10px;
  border-radius:50%;
  background-color: ${props => props.color};
`

export const IndicatorLabel = styled(Text)`
  &&{
    font-size:9px;
  }
`

export const Indicator = styled.div`
  display:grid;
  grid-template-columns: 10px 1fr;
  grid-gap:.2em;
  align-items:center;
  padding:.1em;

`

export const IndicatorsContainer = styled.div`
  display:flex;
  flex-wrap:wrap;
  width:100%;
  justify-content:space-around;
  box-sizing:border-box;

`
