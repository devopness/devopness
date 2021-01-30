import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import Section from '../../../app/components/core/Section/index.js'
import Card from '../../../components/Card'

import { useProjects } from '../../../app/redux/projects/index.js'
import { useServers } from '../../../redux/servers'

import { ComponentContainer, GridContainer } from './styled'

interface ProjectInterface {
  name: string;
  id: number;
  logo_url: string;
  updated_at: string;
}

const handleOpenProject = (projectId: string) => () => {
  navigate(`/projects/${projectId}/environments/`)
}

const generateColor = () => {
  return `hsl(${Math.random() * 360}, 90%, 75%)`
}

const generateSubtitle = (date: string) => {
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `updated at: ${months[parseInt(date.substring(5, 7), 10) - 1]} ${date.substring(8, 10)}, ${date.substring(0, 4)}`
}

const SummaryProjectsPage = () => {
  const [listProjects, setListProjects] = useState([])

  const {
    projects,
    resetCurrentProject,
    openedProject,
    resetProjects,
    fetchProjects,
  } = useProjects()
  const { servers, resetServersData } = useServers()

  useEffect(() => {
    openedProject?.id && resetCurrentProject()
  }, [openedProject?.id])

  useEffect(() => {
    resetServersData()
  }, [servers])

  useEffect(() => {
    if (projects.data && !projects.loading) {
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
            listProjects.map((project: ProjectInterface, index) => (
              <Card
                key={project.id}
                subtitle={generateSubtitle(project.updated_at)}
                title={project.name}
                headerBackgroundColor='transparent'
                showViewButton
                avatarWrapperBackgroundColor={generateColor()}
                onClickView={handleOpenProject(project.id.toString())}
                showActionButton={false}
              />
            ))
          }
        </GridContainer>
      </ComponentContainer>
    </Section>
  )
}

export default SummaryProjectsPage
