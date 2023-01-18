import { type } from 'os'
import { getColor } from 'src/helpers/theme'
import styled from 'styled-components'

export interface ContentDetailProps {
  type: 'default' | 'warning'
}

export const ContentDetail = styled.header<ContentDetailProps>`
  grid-area: content_detail;
  background-color: ${(props) =>
    props.type === 'default'
      ? getColor('grayBackground')
      : getColor('failed10')};
`
