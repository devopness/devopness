import styled from 'styled-components'

import { getColor } from '@devopness/ui-react'

const StyledPre = styled.pre`
  display: block;
  background-color: ${getColor('gray.200')};
  padding: 1rem;
  border-radius: 6px;
  font-family: monospace;
  margin-top: 0.5rem;
  white-space: pre-wrap;
  word-break: break-all;
  overflow-wrap: break-word;
`

export { StyledPre }
