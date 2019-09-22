import styled from 'styled-components'
import CoreText from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  text-align: center;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('background')};
  padding: 3em;
  margin: 4em auto;
  border-radius: 50%;
`

export const Image = styled.img`
  /* width: 200px; */
  margin-bottom: 1em;
  /* min-width: 240px; */
`

export const Text = styled(CoreText)`
  color: ${getColor('secondaryVariant')};
`
