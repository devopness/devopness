import { getFont } from 'src/helpers/theme'
import styled from 'styled-components'

export const AcknowledgmentText = styled.div`
  font-family: ${getFont('roboto')};
  padding-left: 5px;
  font-size: 13px;
  margin: 0;
  color: black;

  & strong {
    white-space: nowrap;
    height: min-content;
    font-weight: 500;
  }
`
