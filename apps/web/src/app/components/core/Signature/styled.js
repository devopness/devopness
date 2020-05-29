import styled from 'styled-components'
import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  height: 42px;
  border-top: 1px solid ${getColor('stroke')};
`

export const Img = styled.img`
  height: 16px;
`
