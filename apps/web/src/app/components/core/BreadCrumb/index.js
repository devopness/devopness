import React from 'react'
import Nodes from './Node'
import { Container } from './styled'

const data = [
  {
    label: 'Projects',
    imagePath: '',
  },
  {
    label: 'Findout',
    imagePath: 'https://devopness-user-content.s3.amazonaws.com/test/images/projects/project-90.png',
  },
  {
    label: 'Servers',
  },
]

const BreadCrumbs = () => {
  return (
    <Container total={data.length}>
      {data.map((node, index) => {
        return (
          <Nodes
            key={node.label + index}
            total={data.length}
            node={node}
            index={index}
          />
        )
      })}

    </Container >
  )
}

export default BreadCrumbs
