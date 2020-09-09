import styled from 'styled-components'
import { getColor } from '../../../app/helpers/theme'

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > Button {
    margin: 0 5px;
  }
`
export const Link = styled.a`
  text-decoration: none;
  color: ${getColor('primary')};
`
