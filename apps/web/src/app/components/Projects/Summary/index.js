import React, { useEffect } from 'react'

import Card from 'app/components/core/Card'
import { Link, navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'

import { useServers } from 'app/redux/servers'

import { useDeployments } from 'app/redux/deployments'

import Section from 'app/components/core/Section'

import {
  ComponentContainer,
  GridContainer,

} from './styled'

const SummaryProjectsPage = () => {
  const {
    projectsList,
    resetCurrentProject,
    openedProject,
    imageCache,
    resetProjects,
    fetchProjectsList,
  } = useProjects()
  const { resetProjectDeployments, projectDeployments } = useDeployments()
  const { servers, resetServers } = useServers()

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

  const checkImageCache = (project) =>
    imageCache.name === project.name ? imageCache.logo_image : project.logo_url
  if (projectsList && !(projectsList.length > 0)) { navigate('/onboarding/') }
  return (
    <>
      <Section>

        <ComponentContainer>
          <GridContainer>

            {projectsList && projectsList.map((project, index) =>
              <Card
                key={project.id}
                projectId={project.id}
                variant='projectMiniCard'
                index={index}
                title={project.name}
                imagePath={checkImageCache(project)}
              />

            )}

            <Link to={`/projects/new/`}>
              <Card variant='projectMiniCard' />
            </Link>
          </GridContainer>
        </ComponentContainer>
      </Section>
    </>

  )
}

export default SummaryProjectsPage
