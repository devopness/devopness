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
    resetOpenedProject,
    openedProject,
    resetProjects,
    fetchProjects,
  } = useProjects()
  const { resetProjectDeployments, projectDeployments } = useDeployments()
  const { servers, resetServersData } = useServers()

  useEffect(() => {
    openedProject.data?.id && resetOpenedProject()
  }, [openedProject.data?.id])

  useEffect(() => {
    resetServersData()
  }, [servers])

  useEffect(() => {
    resetProjectDeployments()
  }, [projectDeployments.data])

  useEffect(() => {
    if (projects.data) {
      setListProjects(projects.data)
    }
  }, [projects.loading])

  useEffect(() => {
    resetProjects()
    fetchProjects()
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
                imagePath={project.logo_url}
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
