import Highlight from 'react-highlight'
import styled from 'styled-components'
import 'highlight.js/styles/github.css'

import { mediaQueryUpTo } from 'src/helpers/theme'

import CoreButton from 'app/components/core/Button'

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
  padding: 0 24px;
`

export const Container = styled.div`
  padding: 20px 0;
  ${mediaQueryUpTo('large', `max-width: 340px`)};
`
