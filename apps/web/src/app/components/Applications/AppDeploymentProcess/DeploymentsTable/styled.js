import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import CoreTable from 'app/components/core/Table'

import { getColor } from 'app/helpers/theme'

export const ContainerInfo = styled.div`
  display:grid;
  grid-template-columns: repeat(auto-fit, 100px);
  grid-gap:1em;
`

export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  &&& {
    font-size: 0.9rem;
    color: ${props => getColor(props.highlight ? 'white' : props.color || 'secondary')};
  }
`

export const Button = styled(CoreButton)`
  min-width: unset;
  width: 100px;
  height: 24px;
  padding: 5px 24px;

  &:hover, &:focus {
    background-color: ${props => !props.withoutHover && getColor((props.color || props.background))};
    color: ${props => props.highlight && getColor('white')}
  }
`

export const StatusButton = styled(Button)`
  margin-right: 10px;
`

export const Table = styled(CoreTable)`
  padding:25px;
  
  background-color:${props => getColor(props.headerColor)};
  &&& {  
    height: 63px;
    max-height: 63px;
    box-sizing:border-box;
  }
`
