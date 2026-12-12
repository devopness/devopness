import { NavigationLink } from '@devopness/ui-react'
import styled from 'styled-components'

const TruncatedLink = styled(NavigationLink)`
  font-size: '1.25rem';
  line-height: '1.75rem';
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 300px;

  @media (min-width: 768px) {
    max-width: 500px;
  }

  @media (min-width: 1024px) {
    max-width: 600px;
  }
`

export { TruncatedLink }
