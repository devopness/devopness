import styled from 'styled-components'
import { mediaQueryUpTo } from 'app/helpers/theme'

export const Container = styled.div`
  padding : 0 30%;
  ${mediaQueryUpTo('medium', 'padding: 0%;')}
`
