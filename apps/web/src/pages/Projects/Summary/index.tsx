import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

import Section from '../../../app/components/core/Section/index.js'
import Card from '../../../components/Card'

import { useProjects } from '../../../app/redux/projects/index.js'
import { useServers } from '../../../redux/servers'

import { getMiniCardBackground } from '../../../helpers/theme'

import { ComponentContainer, GridContainer } from './styled'

interface ProjectInterface {
  name: string;
  id: number;
  logo_url: string;
  updated_at: string;
}

const handleOpenProject = (projectId: number) => () => {
  navigate(`/projects/${projectId}/environments/`)
}
const handleEditProject = (projectId: number) => () => {
  navigate(`/projects/${projectId}/edit/`)
}

const SummaryProjectsPage = () => {
  const { projects } = useProjects()
  const { servers, resetServersData } = useServers()

  useEffect(() => {
    resetServersData()
  }, [servers])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Section>
      <ComponentContainer>
        <GridContainer>
          {
            (projects?.data || []).map((project: ProjectInterface, key: number) => (
              <Card
                key={project.id}
                title={project.name}
                avatarWrapperBackgroundColor={getMiniCardBackground(key)}
                onClickView={handleOpenProject(project.id)}
                onClickAction={handleEditProject(project.id)}
                actionButton='edit'
                hideSubtitle
                showViewButton
                showActionButton
              />
            ))
          }
        </GridContainer>
      </ComponentContainer>
    </Section>
  )
}

export default SummaryProjectsPage
