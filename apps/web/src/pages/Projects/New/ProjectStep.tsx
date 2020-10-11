import React from 'react';

import { Text, Illustration } from '../../../components/Forms'

import projectImage from 'assets/images/create_projectstep2.png'

import { Img } from './styled'

const ProjectStep = () => {
  return (<>
    <Text
      title='The starting point begins with your project'
      subTitle={`
        The project at Devopness is like a big umbrella that brings
        together everything you need to deliver the solution to your audience.
      `}
    />
    <Illustration>
      <Img src={projectImage} />
    </Illustration>
  </>)
}

export default ProjectStep;
