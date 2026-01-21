'use client'

import { getColor, getFont } from '@devopness/ui-react'
import { Link } from '@reach/router'
import styled from 'styled-components'

// FAQ: why $ prefix on props?
//   A: Styled Component v5.1 Transient prop format
//      Read more @ https://styled-components.com/docs/api#transient-props

type ReachRouterLinkProps = {
  $showUnderline: boolean
  $showUnderlineOnHover: boolean
}

const ReachRouterLink = styled(Link)<ReachRouterLinkProps>`
  display: flex;
  align-items: center;
  cursor: pointer;
  font-family: ${getFont('roboto')};
  margin-right: 5px;
  color: ${getColor('purple.800')};

  text-decoration: ${(props) => (props.$showUnderline ? 'underline' : 'none')};

  &:hover {
    color: ${getColor('blue.950')};
    text-decoration: ${(props) =>
      props.$showUnderlineOnHover ? 'underline' : 'none'};
  }
`

export { ReachRouterLink }
