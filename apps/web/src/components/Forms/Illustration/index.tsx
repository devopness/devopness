import React from 'react'

import { Wrapper } from './styled'

export type IllustrationProps = {
  children: React.ReactNode
}

function Illustration(props: IllustrationProps) {
  return <Wrapper>{props.children}</Wrapper>
}

export default Illustration
