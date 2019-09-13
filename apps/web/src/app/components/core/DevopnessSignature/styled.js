import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreLogo from 'app/components/core/Logo'

export const Text = styled(CoreText)`
  color: white;
  font-weight: bold;
  text-transform: uppercase;
`

export const Logo = styled(CoreLogo)`
  vertical-align: middle;
  padding: 10px;

  &&& {
    height: 32px;
    width: unset;
    margin-top: unset;
    margin-bottom: 5px;
  }
`
