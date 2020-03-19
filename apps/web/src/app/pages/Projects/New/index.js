import React from 'react'

import StepperNewProject from 'app/components/Projects/StepperNewProject'

import {
  ComponentContainer,
  GridContainer,
  TitleContainer,
  Title,
} from './styled'

const ProjectsPage = () => {
  return (
    <ComponentContainer>
      <TitleContainer>
        <Title>Project setup</Title>
      </TitleContainer>

      <GridContainer>
        <StepperNewProject />
      </GridContainer>
    </ComponentContainer>
  )
}

export default ProjectsPage
