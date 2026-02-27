import { getColor, getFont } from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import styled from 'styled-components'

// FAQ: why $ prefix on props?
//   A: Styled Component v5.1 Transient prop format
//      Read more @ https://styled-components.com/docs/api#transient-props

type DevopnessLinkProps = {
  $showUnderline: boolean
  $showUnderlineOnHover: boolean
}

const CustomDevopnessLink = styled(Link)<DevopnessLinkProps>`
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

export { CustomDevopnessLink }
