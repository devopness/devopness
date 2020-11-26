import React, { useState, useEffect } from 'react'
import { Link } from '@reach/router'

import Section from 'app/components/core/Section'
import Card from 'app/components/core/Card'

import { useProjects } from 'app/redux/projects'
import { useServers } from '../../../../redux/servers'
import { useDeployments } from 'app/redux/deployments'

import { ComponentContainer, GridContainer } from './styled'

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
    if (imageCache.name === project.name) {
      return imageCache.logo_image
    }
    return project.logo_url
  }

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
    }
  }, [projects.loading])

  useEffect(() => {
    resetProjects()
    fetchProjectsList()
    window.scrollTo(0, 0)
  }, [])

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
