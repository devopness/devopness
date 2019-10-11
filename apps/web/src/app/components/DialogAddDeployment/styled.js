import styled from 'styled-components'

import CoreDialog from 'app/components/core/Dialogs/BaseDialog'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import CoreLoader from 'app/components/core/Loader'

import { getFont } from 'app/helpers/theme'

export const FormContainer = styled.form`
  margin: 0 20px;
`

export const GridContainer = styled.div`
  margin: 0 auto;
`

export const Dialog = styled(CoreDialog)`
  /* width: 512px; */
  width: 600px;
`

export const Button = styled(CoreButton)`
  margin: 2em 0;
  width: 100%;
`

export const Loader = styled(CoreLoader)`
  margin: 4em 0;
  width: 100%;
`

export const Text = styled(CoreText)`
  text-align: center;

  &&& {
    font-family: ${getFont()};
    font-weight: 500;
    padding: 20px 40px;
  }
`
