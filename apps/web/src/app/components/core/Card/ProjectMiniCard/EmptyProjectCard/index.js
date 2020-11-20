import React from 'react'

import {
  TitleContainer,
  ImageContainer,
  Title,
  InitialLetter,
} from './styled'

const EmptyProjectCard = () => {
  return (
    <>
      <ImageContainer>
        <InitialLetter>
          +
        </InitialLetter>
      </ImageContainer>

      <TitleContainer>
        <Title className='translate'>
          New project
        </Title>
      </TitleContainer>
    </>
  )
}

export default EmptyProjectCard
