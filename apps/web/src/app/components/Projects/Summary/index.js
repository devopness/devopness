import React, { useEffect } from 'react'
import SubMenu from 'app/components/core/SubMenu'

import Card from 'app/components/core/Card'
import { Link, navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'

import Section from 'app/components/core/Section'

import {
  ComponentContainer,
  GridContainer,

} from './styled'

const menu = {
  titles: ['All Projects'],
  buttons: []
}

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
    <>
      <SubMenu menu={menu} />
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

export default ProjectsPage
