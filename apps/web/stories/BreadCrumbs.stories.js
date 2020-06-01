import React, { useState, useCallback } from 'react'
import { withKnobs, text, button } from '@storybook/addon-knobs'

import Breadcrumbs from 'app/components/core/BreadCrumb'

export default {
  title: 'Breadcrumbs',
  component: Breadcrumbs,
  decorators: [withKnobs],
}

const defaultRoutes = [
  {
    label: 'Route 1',
    link: '',
  }
]

export const Default = () => {
  const [routes, setRoutes] = useState(defaultRoutes)

  const addRoute = useCallback((name) => {
    defaultRoutes.push({ label: name })

    setRoutes(defaultRoutes)
  }, [routes])

  const removeRoute = useCallback(() => {
    if (routes.length > 1) {
      defaultRoutes.pop()

      setRoutes(defaultRoutes)
    }
  }, [routes])

  const addIcon = useCallback(() => {
    defaultRoutes[defaultRoutes.length - 1] = { ...defaultRoutes[defaultRoutes.length - 1], icon: 'aws' }

    setRoutes(defaultRoutes)
  }, [routes])

  button('Go Back Route', removeRoute)
  const route = text('Route Name', 'Route 2')
  button('Advance Route', () => addRoute(route))
  button('Add Icon', addIcon)

  return (
    <Breadcrumbs
      test
      routes={routes}
      stroke={text('Stroke Color', '#dfe6ff')}
      background={text('Background Color', '#ffffff')}
    />
  )
}

const defaultRoutes2 = [
  {
    label: 'Route 1',
    link: '',
  },
  {
    label: 'Route with long text',
    link: '',
  },
]

export const BreadCrumbsTooltip = () => {
  const [routes, setRoutes] = useState(defaultRoutes2)

  const addRoute = useCallback((name) => {
    defaultRoutes2.push({ label: name })

    setRoutes(defaultRoutes2)
  }, [routes])

  const removeRoute = useCallback(() => {
    if (routes.length > 1) {
      defaultRoutes2.pop()

      setRoutes(defaultRoutes2)
    }
  }, [routes])

  const addIcon = useCallback(() => {
    defaultRoutes2[defaultRoutes2.length - 1] = { ...defaultRoutes2[defaultRoutes2.length - 1], icon: 'aws' }

    setRoutes(defaultRoutes2)
  }, [routes])

  button('Go Back Route', removeRoute)
  const route = text('Route Name', 'Route 2')
  button('Advance Route', () => addRoute(route))
  button('Add Icon', addIcon)

  return (
    <Breadcrumbs
      test
      routes={routes}
      stroke={text('Stroke Color', '#dfe6ff')}
      background={text('Background Color', '#ffffff')}
    />
  )
}
