import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

import { getColor } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
  width:100%;
  min-width:0px;
`

export const Container = styled.div`
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('background')};
  margin: 4em auto;
  border-radius: 50%;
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
