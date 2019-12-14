import styled from 'styled-components'

import Text from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const TitleContainer = styled.div`
  display: flex;
  justify-content:flex-end;
  border-top:1px solid ${getColor('stroke')};
  padding:15px;
`

export const ImageContainer = styled.div`
  padding:15px;
  display: flex;
  justify-content: center;
  border-radius: 10px 10px 0px 0px;
`

export const Title = styled(Text)`
  &&{
    font-weight: bold;
    font-size: 16px;
  }

`

export const InitialLetter = styled(Text)`
  &&{
    font-size: 100px;
    color: ${getColor('primary')};
  }
`
