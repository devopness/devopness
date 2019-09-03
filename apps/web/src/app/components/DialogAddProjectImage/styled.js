import styled from 'styled-components'

import CoreDialog from 'app/components/core/Dialogs/BaseDialog'
import CoreButton from 'app/components/core/Button'

// import { getColor, getFont } from 'app/helpers/theme'

export const Image = styled.img`
  width: 512px;
  height: 512px;
  margin: 0 auto;
`

export const Input = styled.input`
  width: 512px;
  display: none;
`

export const Dialog = styled(CoreDialog)`
  /* width: 512px; */
`

export const Button = styled(CoreButton)`
  /* width: 512px; */
`
