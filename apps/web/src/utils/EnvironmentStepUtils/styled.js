import styled from 'styled-components'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import { getFont } from 'app/helpers/theme'

export const Grid = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${({ header }) => header ? '10px' : '100%'};
`

export const ErrorMessage = styled(ErrorMessageComponent)`
  font-family: ${getFont('robotoDefault')}
`
