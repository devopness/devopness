import React, { useState, useEffect } from 'react'

import Card from 'app/components/core/Card'
import { Link, navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'

import { useServers } from '../../../../redux/servers'

import { useDeployments } from 'app/redux/deployments'

import Section from 'app/components/core/Section'

import {
  ComponentContainer,
  GridContainer,
} from './styled'

const SummaryProjectsPage = () => {
  const [listProjects, setListProjects] = useState([])

  const {
    projects,
    resetCurrentProject,
    openedProject,
    imageCache,
    resetProjects,
    fetchProjectsList,
  } = useProjects()
  const { resetProjectDeployments, projectDeployments } = useDeployments()
  const { servers, resetServers } = useServers()

  const checkImageCache = (project) => {
    return imageCache.name === project.name
      ? imageCache.logo_image
      : project.logo_url
  }

  useEffect(() => {
    resetProjects()
    fetchProjectsList()
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    openedProject?.id && resetCurrentProject()
  }, [openedProject?.id])

  useEffect(() => {
    resetServers()
  }, [servers])

  useEffect(() => {
    resetProjectDeployments()
  }, [projectDeployments.data])

  useEffect(() => {
    if (projects.data && !projects.loading) {
      setListProjects(projects.data)

      if (projects.data.length === 0) {
        navigate('/projects/add/')
      }
    }
  }, [projects.data])

  return (
    <Section>
      <ComponentContainer>
        <GridContainer>
          {
            listProjects.map((project, index) => (
              <Card
                key={project.id}
                projectId={project.id}
                variant='projectMiniCard'
                index={index}
                title={project.name}
                imagePath={checkImageCache(project)}
              />
            ))
          }
          <Link to={`/projects/add/`}>
            <Card variant='projectMiniCard' />
          </Link>
        </GridContainer>
      </ComponentContainer>
    </Section>
  )
}

export default SummaryProjectsPage
