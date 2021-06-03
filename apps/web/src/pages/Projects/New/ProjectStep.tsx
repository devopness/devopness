import React from 'react'

import { Text, Illustration } from '../../../components/Forms'

import projectImage from 'assets/images/add-project-image.png'

import { Img } from './styled'

const ProjectStep = () => {
  return (
    <>
      <Text
        title="Start your project"
        subTitle={`Its work toward infrastructure turns into modules within the Devopness system which help manage and optimize every process of these demands routine.`}
      />
      <Illustration>
        <Img src={projectImage} />
      </Illustration>
    </>
  )
}

export default ProjectStep
