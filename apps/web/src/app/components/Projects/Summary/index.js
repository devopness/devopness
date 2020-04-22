import React, { useEffect } from 'react'

import Card from 'app/components/core/Card'
import { Link, navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'

import Section from 'app/components/core/Section'

import {
  ComponentContainer,
  GridContainer,
  TitleContainer,
  Title,
} from './styled'

const ProjectsPage = () => {
  const {
    projectsList,
    resetCurrentProject,
    openedProject,
    imageCache,
  } = useProjects()

  useEffect(() => {
    resetCurrentProject()
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    openedProject.isNameValid &&
      resetCurrentProject()
  }, [openedProject.isNameValid])

  useEffect(() => {
    resetCurrentProject()
  }, [openedProject?.id])

  const checkImageCache = (project) =>
    imageCache.name === project.name ? imageCache.logo_image : project.logo_url
  if (projectsList && !(projectsList.length > 0)) { navigate('/onboarding/') }
  return (
    <Section>
      <ComponentContainer>
        <TitleContainer>
          <Title>All Projects</Title>
        </TitleContainer>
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

          <Link to={`/new-project`}>
            <Card variant='projectMiniCard' />
          </Link>
        </GridContainer>
      </ComponentContainer>
    </Section>

  )
}

export default ProjectsPage
