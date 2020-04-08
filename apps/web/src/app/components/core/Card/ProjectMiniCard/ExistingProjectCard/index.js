import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { getMiniCardBackground } from 'app/helpers/theme'

import {
  TitleContainer,
  Bottom,
  ImageContainer,
  Title,
  InitialLetter,
  ButtonContainer,
  HoverButton,
  Link,
  Container,
} from './styled'

const ExistingProjectCard = ({ title, projectId, index, imagePath }) => {
  const [hover, setHover] = useState(false)
  return (
    <Container
      onMouseEnter={() => { setHover(true) }}
      onMouseLeave={() => { setHover(false) }}
    >
      {!hover
        ? (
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
        )
        : (
          <ImageContainer
            backgroundImage={imagePath}
            backgroundColor={!imagePath && getMiniCardBackground(index)}>
            <ButtonContainer>

              <Link onClick={() => navigate(`projects/${projectId}/`)} >
                <HoverButton variant='outlined'>
                  VIEW PROJECT
                </HoverButton>
              </Link >

            </ButtonContainer>
          </ImageContainer>
        )
      }
      <Bottom>
        <TitleContainer>
          <Title>
            {title.length <= 20 ? title : `${title.slice(0, 20)}...`}
          </Title>
        </TitleContainer>
      </Bottom>

    </Container>
  )
}

ExistingProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  projectId: PropTypes.number.isRequired,
  imagePath: PropTypes.string
}

export default ExistingProjectCard
