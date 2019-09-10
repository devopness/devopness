import Highlight from 'react-highlight'
import 'highlight.js/styles/github.css'
import CoreButton from 'app/components/core/Button'

import styled from 'styled-components'

export const CodeHighlight = styled(Highlight)`
  overflow: auto;
  border-radius: 5px;

  &&& {
    padding: 1em .5em .5em;
    display: ${props => props.children ? 'block' : 'none'};
  }
`

export const Button = styled(CoreButton)`
  width: unset;
  margin: 0 auto;
`

export const Container = styled.div`
  padding: 20px 0;
`
