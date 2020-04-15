import React from 'react'

import StepperEditProject from 'app/components/Projects/StepperEditProject'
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
            <StepperEditProject />
          </GridContainer>
        </ComponentContainer>
      </Section>
    </>
  )
}

export default ProjectsPage
