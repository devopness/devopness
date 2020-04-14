import React from 'react'

import StepperNewProject from 'app/components/Projects/StepperNewProject'
import SubMenu from 'app/components/core/SubMenu'
import Section from 'app/components/core/Section'

import {
  ComponentContainer,
  GridContainer,
} from './styled'

const ProjectsPage = () => {
  const menu = {
    titles: [
      'Project setup'
    ]
  }
  return (
    <>
      <SubMenu menu={menu} />
      <Section>
        <ComponentContainer>

          <GridContainer>
            <StepperNewProject />
          </GridContainer>
        </ComponentContainer>
      </Section>
    </>
  )
}

export default ProjectsPage
