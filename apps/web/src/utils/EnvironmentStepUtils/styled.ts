import styled from 'styled-components'

import ErrorMessageComponent from '../../app/components/core/ErrorMessage'

import { getFont } from '../../app/helpers/theme'

type GridProps = {
  header?: boolean;
}

export const Grid = styled.div<GridProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${(props) => props?.header ? '10px' : '100%'};
`

export const ErrorMessage = styled(ErrorMessageComponent)`
  font-family: ${getFont('robotoDefault')}
`
