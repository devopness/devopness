import styled from 'styled-components'
import CoreLoader from 'app/components/core/Loader'

import { Header as CoreHeader } from '../styled'

const Loader = styled(CoreLoader)`
  margin-top: 42px;
`

const Header = styled(CoreHeader)`
  padding-bottom: 20px;
`

export {
  Loader,
  Header,
}
