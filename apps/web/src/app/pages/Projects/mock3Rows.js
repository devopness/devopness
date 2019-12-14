// TODO: Remove this page after demo
import React from 'react'

import Card from 'app/components/core/Card'

import { useProjects } from 'app/redux/projects'

import {
  ComponentContainer,
  GridContainer,
  TitleContainer,
  Title,
} from './styled'

const ProjectsPage = () => {
  const { projectsList } = useProjects()
  const testList = [
    {
      id: '1',
      name: 'palalala'
    },
    {
      id: '2',
      name: 'ggflalala'
    },
    {
      id: '3',
      name: 'cglalala'
    },
    {
      id: '4',
      name: 'cxlalala'
    },
    {
      id: '5',
      name: 'ASalalala'
    },
    {
      id: '6',
      name: 'galalala'
    },
    {
      id: '7',
      name: 'palalala'
    },
    {
      id: '8',
      name: 'ggflalala'
    },
    {
      id: '9',
      name: 'cglalala'
    },
    {
      id: '10',
      name: 'cxlalala'
    },
    {
      id: '11',
      name: 'ASalalala'
    },
    {
      id: '12',
      name: 'ASalalala'
    },
  ]

  console.log(projectsList)
  return (
    <ComponentContainer>
      <TitleContainer>
        <Title>All Projects</Title>
      </TitleContainer>
      <GridContainer>

        {testList.map((project, index) =>
          <Card
            key={project.id}
            variant='projectMiniCard'
            index={index}
            title={project.name} />
        )}

        <Card variant='projectMiniCard' />
      </GridContainer>
    </ComponentContainer>
  )
}

export default ProjectsPage
