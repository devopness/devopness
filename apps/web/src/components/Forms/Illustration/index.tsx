import React from 'react'

import { Wrapper } from './styled'

export type IllustrationProps = {
  children: React.ReactNode
}

const Illustration = (props: IllustrationProps) => (
  <Wrapper>{props.children}</Wrapper>
)

export default Illustration
