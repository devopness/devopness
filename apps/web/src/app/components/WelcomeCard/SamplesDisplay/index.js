
import React from 'react'

import SimpleProjectImg from 'assets/images/card_simple-project-01.svg'
import ComplexProjectImg from 'assets/images/card_complex-project-02-01.svg'

import {
  SamplesContainer,
  ProjectContainer,
  ProjectImage,
  ImageContainer,
  BoldText,
} from './styled'

const SamplesDisplay = () => (

  <SamplesContainer>

    <ProjectContainer>
      <ImageContainer>

        <ProjectImage src={SimpleProjectImg} />
      </ImageContainer>

      <BoldText variant='h5' color='secondary'>
        Simple project
      </BoldText>

    </ProjectContainer>

    <ProjectContainer>
      <ImageContainer>
        <ProjectImage src={ComplexProjectImg} />
      </ImageContainer>
      <BoldText variant='h5' color='secondary'>
        Complex project
      </BoldText>
    </ProjectContainer>

  </SamplesContainer>

)

export default SamplesDisplay
