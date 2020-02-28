import React from 'react'

import useBreadcrumbs from 'app/hooks/breadcrumbs'

import Nodes from './Node'
import { Container } from './styled'

const BreadCrumbs = () => {
  const { pathList } = useBreadcrumbs()

  return (
    <Container total={pathList.length}>
      {pathList.map((node, index) => {
        return (
          <Nodes
            key={node.label + index}
            link={node.link}
            total={pathList.length}
            node={node}
            index={index}
          />
        )
      })}

    </Container >
  )
}

export default BreadCrumbs
