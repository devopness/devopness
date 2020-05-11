import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

import CoreText from 'app/components/core/Text'

export const Container = styled.div`
  border-radius: 10px;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('white')};
`

export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  color: ${getColor('secondaryVariant')};
`
