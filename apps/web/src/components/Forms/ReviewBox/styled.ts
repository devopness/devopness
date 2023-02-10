import { getColor } from 'src/helpers/theme'
import styled from 'styled-components'

export interface ContentDetailProps {
  type?: 'default' | 'warning'
}

const getBackgroundColor = (props: ContentDetailProps) => {
  switch (props.type) {
    case 'warning':
      return getColor('failed10')
    case 'default':
      return getColor('grayBackground')
    default:
      return getColor('white')
  }
}

export const ContentDetail = styled.header<ContentDetailProps>`
  grid-area: content_detail;
  background-color: ${(props) => getBackgroundColor(props)};
`
