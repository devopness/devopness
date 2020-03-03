import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import CoreTable from 'app/components/core/Table'

import { getColor } from 'app/helpers/theme'

export const Table = styled(CoreTable)`
  padding:20px;
`
export const Container = styled.div`
  text-align: center;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('background')};
  padding: 3em;
  margin: 4em auto;
  border-radius: 50%;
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
