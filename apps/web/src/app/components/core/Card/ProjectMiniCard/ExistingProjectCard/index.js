import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

import EditProject from 'assets/images/edit_project.svg'

import { useProjects } from 'app/redux/projects'
import { getMiniCardBackground } from 'app/helpers/theme'

import {
  TitleContainer,
  ImageContainer,
  IconEditProject,
  Title,
  InitialLetter,
  ButtonContainer,
  HoverButton,
} from './styled'

const ExistingProjectCard = ({ title, index, imagePath }) => {
  const { selectProject } = useProjects()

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
      <TitleContainer>
        <IconEditProject src={EditProject} />
        <Title>
          {title}
        </Title>
      </TitleContainer>

      <ButtonContainer>
        <Link to={`/project`}>
          <HoverButton onClick={() => selectProject(index)} variant='outlined'>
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
  imagePath: PropTypes.string
}

export default ExistingProjectCard
