import React from 'react'
import PropTypes from 'prop-types'

import EditProject from 'assets/images/edit_project.svg'
import { getMiniCardBackground } from 'app/helpers/theme'

import {
  TitleContainer,
  ImageContainer,
  ImageProject,
  IconEditProject,
  Title,
  InitialLetter,
  ButtonContainer,
  HoverButton,
} from './styled'

const ExistingProjectCard = ({ title, index, imagePath }) => {
  return (
    <>
      <ImageContainer bgColor={!imagePath ? getMiniCardBackground(index) : null}>
        {
          imagePath
            ? <ImageProject src={imagePath} />
            : (
              <InitialLetter>
                {title[0].toUpperCase()}
              </InitialLetter>
            )
        }
      </ImageContainer>
      <TitleContainer>
        <IconEditProject src={EditProject} />
        <Title>
          {title}
        </Title>
      </TitleContainer>

      <ButtonContainer>
        <HoverButton variant='outlined'>
          VIEW PROJECT
        </HoverButton>
      </ButtonContainer>
    </>
  )
}
ExistingProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  imagePath: PropTypes.string
}

export default ExistingProjectCard
