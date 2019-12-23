import React from 'react'
import Nodes from './Node'
import { Container } from './styled'

const data = [
  {
    label: 'Projects',
    link: '/projects',
  },
  {
    label: 'Findout',
    imagePath: 'https://devopness-user-content.s3.amazonaws.com/test/images/projects/project-90.png',
    link: '/project',
  },
  {
    label: 'Servers',
    link: '/servers',
  },
]

const BreadCrumbs = () => {
  return (
    <Container total={data.length}>
      {data.map((node, index) => {
        return (
          <Nodes
            key={node.label + index}
            link={node.link}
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
