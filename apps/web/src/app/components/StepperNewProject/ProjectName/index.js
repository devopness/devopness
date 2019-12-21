import React from 'react'

import NewProjectImage from 'assets/images/new_project_image.svg'

import ProjectNameForm from './Form'
import { Step, SubText, Header, NameStepItem, Image } from '../styled'

const ProjectNameStep = (props) => (
  <Step StepItem={NameStepItem} {...props} >
    <Header variant='h4'>
      Create a Project
    </Header>

    <SubText innerText>
      We suggest using the name of your web solution.
    </SubText>

    <Image imagePath={NewProjectImage} />

    <ProjectNameForm {...props} />

  </Step>
)

export default ProjectNameStep
