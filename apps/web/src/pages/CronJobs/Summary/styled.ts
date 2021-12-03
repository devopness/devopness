import styled from 'styled-components'
import { Link as LinkReachRouter } from '@reach/router'
import CoreText from '../../../app/components/core/Text'

import { getColor } from '../../../helpers/theme'

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > devopness-button {
    margin: 0 5px;
  }
`
export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  color: ${getColor('secondaryVariant')};
`

export const Link = styled(LinkReachRouter)`
  color: ${getColor('primary')};
  text-decoration: none;
  cursor: pointer;
`
