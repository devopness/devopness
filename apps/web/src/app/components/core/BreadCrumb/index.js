import React from 'react'

import useBreadcrumbs from 'app/hooks/breadcrumbs'

import Node from './Node'
import NestedNode from './NestedNode'
import { Container } from './styled'

const BreadCrumbs = () => {
  const { pathList } = useBreadcrumbs()

  const buildPaths = () => {
    if (pathList.length > 4) {
      const collapsedItems = pathList.slice(1, pathList.length - 2)
      const newBuildPath = [
        pathList[0],
        { label: ' ... ', list: collapsedItems },
        pathList[pathList.length - 2],
        pathList[pathList.length - 1]]

      return newBuildPath
    } else {
      return pathList
    }
  }

  return (
    <Container total={pathList.length}>
      {buildPaths().map((node, index) => {
        return node.list
          ? (
            <NestedNode
              key={node.label + index}
              node={node}
              list={node.list}
              total={buildPaths().length}
              index={index}
            />
          ) : (
            <Node
              key={node.label + index}
              link={node.link}
              total={buildPaths().length}
              node={node}
              index={index}
            />
          )
      })}

    </Container >
  )
}

export default BreadCrumbs
