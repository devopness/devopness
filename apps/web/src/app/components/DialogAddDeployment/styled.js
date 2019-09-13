import styled from 'styled-components'

import CoreDialog from 'app/components/core/Dialogs/BaseDialog'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

import { getFont } from 'app/helpers/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
`

export const Dialog = styled(CoreDialog)`
  /* width: 512px; */
`

export const Button = styled(CoreButton)`
  margin: 2em 0;
  width: 300px;
`

export const Text = styled(CoreText)`
  text-align: center;

  &&& {
    font-family: ${getFont()};
    padding: 20px 40px;
  }
`
