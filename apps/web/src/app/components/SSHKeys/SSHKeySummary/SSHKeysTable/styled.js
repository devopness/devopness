import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreTable from 'app/components/core/Table'

import { getColor } from 'app/helpers/theme'

export const Table = styled(CoreTable)`
  padding: 25px;
  
  &&& {  
    height: 63px;
    max-height: 63px;
    box-sizing: border-box;
  }
`

export const Container = styled.div`
  border-radius: 10px;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('white')};
`

export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  color: ${getColor('secondaryVariant')};
`
