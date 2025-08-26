import styled from 'styled-components'

import { getColor } from 'src/helpers/theme'

export interface ContentDetailProps {
  type?: 'default' | 'warning'
}

const getBackgroundColor = (props: ContentDetailProps) => {
  switch (props.type) {
    case 'warning':
      return getColor('red.100')
    case 'default':
      return getColor('indigo.100')
    default:
      return getColor('white')
  }
}

export const ContentDetail = styled.header<ContentDetailProps>`
  grid-area: content_detail;
  background-color: ${(props) => getBackgroundColor(props)};
`
