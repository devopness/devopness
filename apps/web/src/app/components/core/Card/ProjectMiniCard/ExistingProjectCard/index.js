import React from 'react'
import PropTypes from 'prop-types'
import { Link } from '@reach/router'

import EditProject from 'assets/images/edit_project.svg'

import { useProjects } from 'app/redux/projects'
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

const ExistingProjectCard = ({ title, projectId, index, imagePath }) => {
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
      <Bottom>
        <IconEditProject src={EditProject} />
        <TitleContainer>
          <Title>
            {title}
          </Title>
        </TitleContainer>
      </Bottom>

      <ButtonContainer>
        <Link to={`/projects/${projectId}`}>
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
  projectId: PropTypes.number.isRequired,
  imagePath: PropTypes.string
}

export default ExistingProjectCard
