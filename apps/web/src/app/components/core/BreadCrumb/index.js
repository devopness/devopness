import React, { useState, useEffect } from 'react'

import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'

import Nodes from './Node'
import { Container } from './styled'

const BreadCrumbs = () => {
  const [state, setState] = useState([])
  const [currentPath, setCurrentPath] = useState(undefined)

  const { openedServer } = useServers()
  const { openedProject, imageCache } = useProjects()

  const checkImageCache = (project) =>
    imageCache.name === project.name ? imageCache.logo_image : project.logo_url

  const getDataByPath = (path) => {
    switch (path) {
      case '/projects':
      case '/new-project':
        return [{
          label: 'Projects',
          link: '/projects',
        }]

      case '/project':
        return [
          {
            label: 'Projects',
            link: '/projects',
          },
          {
            label: openedProject.name,
            imagePath: checkImageCache(openedProject),
            link: '/project',
          },
        ]

      case '/new-server':
        return [
          {
            label: 'Projects',
            link: '/projects',
          },
          {
            label: openedProject.name,
            imagePath: checkImageCache(openedProject),
            link: '/project',
          },
          {
            label: 'Servers',
            link: '/servers',
          },
        ]

      case '/servers':
        return [
          {
            label: 'Projects',
            link: '/projects',
          },
          {
            label: openedProject.name,
            imagePath: checkImageCache(openedProject),
            link: '/project',
          },
          {
            label: openedServer.hostname,
            link: '/server',
          },
        ]

      default:
        return []
    }
  }

  useEffect(() => {
    currentPath !== window.location.pathname &&
    setCurrentPath(window.location.pathname)
  }, [window.location.pathname])

  useEffect(() => {
    const newData = getDataByPath(currentPath)
    newData !== state &&
    setState(newData)
  }, [currentPath])

  return (
    <Container total={state.length}>
      {state.map((node, index) => {
        return (
          <Nodes
            key={node.label + index}
            link={node.link}
            total={state.length}
            node={node}
            index={index}
          />
        )
      })}

    </Container >
  )
}

export default BreadCrumbs
