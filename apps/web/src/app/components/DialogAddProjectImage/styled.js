import styled from 'styled-components'

import CoreDialog from 'app/components/core/Dialogs/BaseDialog'
import CoreText from 'app/components/core/Text'

import { getFont } from 'app/helpers/theme'

export const Dialog = styled(CoreDialog)`
  /* width: 512px; */
`

export const Text = styled(CoreText)`
  text-align: center;

  &&& {
    font-family: ${getFont()};
    padding: 20px 40px;
  }
`
