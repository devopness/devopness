import styled from 'styled-components'

import Text from 'app/components/core/Text'
import { getColor } from 'src/helpers/theme'

export const CentralizedSvgCanvas = styled.svg`
  transform-origin: 50% 50%;
  width: ${props => props.small ? '82px' : '100px'};
`

export const InfoContainer = styled.div`
  position: absolute;
  width:100%;
  height:100%;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
`

export const CircleContainer = styled.div`
  position: relative;
  width:${props => props.small ? '82px' : '100px'};
`

export const CounterText = styled(Text)`
  && {
    font-size:${props => props.small ? '38px' : '53px'};
    color: ${getColor('secondary')};
    line-height:0.8;
  }
`

export const CounterTitle = styled(Text)`
  && {
    font-size:${props => props.small ? '9px' : '11px'};
    color: ${getColor('secondary')};
  }
`
