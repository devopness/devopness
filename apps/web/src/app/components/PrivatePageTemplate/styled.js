import styled from 'styled-components'

import Card from 'app/components/core/Card'

export const CardContainer = styled(Card)`
  margin: 40px 0;
  filter: ${props => props.hasProject ? 'none' : 'grayscale()'};
`
