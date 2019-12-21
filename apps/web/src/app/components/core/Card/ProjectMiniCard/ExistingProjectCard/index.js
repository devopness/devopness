import React from 'react'
import PropTypes from 'prop-types'

import EditProject from 'assets/images/edit_project.svg'
import { getMiniCardBackground } from 'app/helpers/theme'

import {
  TitleContainer,
  Bottom,
  ImageContainer,
  IconEditProject,
  Title,
  InitialLetter,
  ButtonContainer,
  HoverButton,
} from './styled'

const ExistingProjectCard = ({ title, index, imagePath }) =>
  (
    <>
      <ImageContainer backgroundImage={imagePath} backgroundColor={!imagePath && getMiniCardBackground(index)}>
        {
          !imagePath &&
          (
            <InitialLetter>
              {title[0]}
            </InitialLetter>
          )
        }
      </ImageContainer>
      <Bottom>
        <IconEditProject src={EditProject} />
        <TitleContainer>
          <Title>
            {title}
          </Title>
        </TitleContainer>
      </Bottom>

      <ButtonContainer>
        <HoverButton variant='outlined'>
          VIEW PROJECT
        </HoverButton>
      </ButtonContainer>
    </>
  )

ExistingProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  imagePath: PropTypes.string
}

export default ExistingProjectCard
