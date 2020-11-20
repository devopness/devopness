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
      backgroundColor={!imagePath && getMiniCardBackground(index)}
    >
      <ImageContainer backgroundImage={imagePath} >
        {
          !imagePath &&
          (
            <InitialLetter>
              {title[0]}
            </InitialLetter>
          )
        }
        {
          hover &&
          (
            <ButtonContainer backgroundImage={imagePath} >
              <Link onClick={() => navigate(`${projectId}/`)} >
                <HoverButton variant='outlined'>
                  VIEW PROJECT
                </HoverButton>
              </Link >
            </ButtonContainer>
          )
        }
      </ImageContainer>

      <Bottom>
        <TitleContainer>
          <Title className='translate'>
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
