import React, { useState, useEffect, useCallback } from 'react'
import { Link, navigate } from '@reach/router'

import Section from '../../core/Section/index.js'
import {Card} from '../../../../components/Card'

import { useProjects } from '../../../redux/projects/index.js'
import { useServers } from '../../../../redux/servers'
import { useDeployments } from '../../../redux/deployments/index.js'

import { ComponentContainer, GridContainer } from './styled'

interface ProjectInterface {
  name: string;
  id: number;
  logo_url:string;
  updated_at: string;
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
  const { resetProjectDeployments, projectDeployments } = useDeployments()
  const { servers, resetServersData } = useServers()

  useEffect(() => {
    openedProject?.id && resetCurrentProject()
  }, [openedProject?.id])

  useEffect(() => {
    resetServersData()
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
    fetchProjects()
    window.scrollTo(0, 0)
  }, [])

  const handleOpenProject = useCallback((projectId: string) => (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    navigate(`/projects/${projectId}/`)
  },[])

  const generateColor = () =>{
    return `hsl(${Math.random() * 360}, 90%, 75%)`;
  }

  const generateSubtitle = (date:string) => {
    var months = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];
    return `updated at: ${months[parseInt(date.substring(5,7),10)-1]} ${date.substring(8,10)}, ${date.substring(0,4)}`
  }
  return (
    <Section>
      <ComponentContainer>
        <GridContainer>
          {
            listProjects.map((project: ProjectInterface, index) => (
              <Card
                key={project.id}
                cardType="project"
                subtitle={generateSubtitle(project.updated_at)}
                title={project.name}
                color={generateColor()}
                onCLickView={ handleOpenProject(project.id.toString()) }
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
