import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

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
  Link
} from './styled'

const ExistingProjectCard = ({ title, projectId, index, imagePath }) => {
  return (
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
        <Link onClick={() => navigate(`projects/${projectId}/`)} >
          <HoverButton variant='outlined'>
            VIEW PROJECT
          </HoverButton>
        </Link >

      </ButtonContainer>
    </>
  )
}

ExistingProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  projectId: PropTypes.number.isRequired,
  imagePath: PropTypes.string
}

export default ExistingProjectCard
