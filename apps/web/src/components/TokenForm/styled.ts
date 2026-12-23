import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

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

const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`

const DetailsContainer = styled.div`
  display: block;
  background-color: ${getColor('gray.200')};
  padding: 1rem;
  border-radius: 6px;
  font-family: monospace;
  margin-top: 0.5rem;
`

export { DetailsContainer, Img, StyledPre }
