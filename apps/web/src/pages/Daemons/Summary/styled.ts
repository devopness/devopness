import styled from 'styled-components'
import CoreText from '../../../app/components/core/Text'

import { getColor } from '../../../app/helpers/theme'

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > Button {
    margin: 0 5px;
  }
`
export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  color: ${getColor('secondaryVariant')};
`

export const Link = styled.a`
  text-decoration: none;
  color: ${getColor('primary')};
`

export const ButtonLink = styled.button`
  color: ${getColor('primary')};
  background-color: transparent;
  border: none;
  margin: 0;
  padding: 0;
  cursor: pointer;
  text-overflow: ellipsis;
`;