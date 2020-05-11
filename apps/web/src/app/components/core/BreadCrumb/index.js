import React from 'react'
import PropTypes from 'prop-types'

import useBreadcrumbs from 'app/hooks/breadcrumbs'
import Node from './Node'
import NestedNode from './NestedNode'
import { Container } from './styled'

const BreadCrumbs = ({ test, routes, stroke, background }) => {
  const { pathList } = !test && useBreadcrumbs()

  const buildPaths = (paths) => {
    if (paths.length > 4) {
      const collapsedItems = paths.slice(1, paths.length - 2)
      const newBuildPath = [
        paths[0],
        { label: ' ... ', list: collapsedItems },
        paths[paths.length - 2],
        paths[paths.length - 1]]

      return newBuildPath
    } else {
      return paths
    }
  }

  const paths = buildPaths(test ? routes : pathList)
  const color = paths[paths.length - 1] && paths[paths.length - 1].label

  return (
    <Container stroke={stroke} background={background} color={color}>
      {paths.map((node, index) => {
        return node.list
          ? (
            <NestedNode
              key={node.label + index}
              node={node}
              list={node.list}
              total={paths.length}
              index={index}
            />
          ) : (
            <Node
              stroke={stroke}
              currentRoute={paths[paths.length - 1].label}
              key={node.label + index}
              link={node.link}
              total={paths.length}
              node={node}
              index={index}
            />
          )
      })}
    </Container >
  )
}

BreadCrumbs.propTypes = {
  test: PropTypes.bool,
  routes: PropTypes.array,
  stroke: PropTypes.string,
  background: PropTypes.string
}

export default BreadCrumbs
