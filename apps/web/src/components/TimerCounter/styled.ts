import styled from 'styled-components'

import { getColor } from '../../app/helpers/theme'

export const Container = styled.div`
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 50px;
  width: 100%;
  height: 25px;
  padding: 0 10px;
  border-radius: 20px;
  border: 1px solid ${getColor('gray')};
  background: ${getColor('white')};
`
