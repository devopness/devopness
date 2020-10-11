import styled from 'styled-components'

import { getColor } from '../../../app/helpers/theme'

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 126px;
  border-bottom: 1px solid ${getColor('gray20')};
`
