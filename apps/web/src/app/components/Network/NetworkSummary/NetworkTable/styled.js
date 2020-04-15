import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import CoreTable from 'app/components/core/Table'

export const Table = styled(CoreTable)`
  padding:25px;
    &&& {  
    height: 63px;
    max-height: 63px;
    box-sizing:border-box;
  }
`
export const Container = styled.div`
  border-radius:10px;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('white')};
`

export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  color: ${getColor('secondaryVariant')};
`

export const Button = styled(CoreButton)`
  &:hover, &:focus {
    background-color: ${props => getColor(props.color)};
    color: ${getColor('white')}
  }
`
