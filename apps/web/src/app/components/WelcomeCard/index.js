import React from 'react'
import SamplesDisplay from './SamplesDisplay'
import { Link } from '@reach/router'

import {
  ContentGrid,
  ComponentContainer,
  ProjectButton,
  BoldText,
  Title,
  Text,
  Container,
} from './styled'

const WelcomeCard = () => (
  <Container>

    <ContentGrid>

      <ComponentContainer>
        <Title variant='h3' color='secondary'>
          Welcome to devopness
        </Title>

        <div />

        <Text variant='h6' color='secondary'>
          Before we start, we need to align how devopness organization works! To control your application lifecycle, servers, databases and credentials in a more practical way we use projects!
        </Text>

        <BoldText variant='h5' color='secondary'>
          Project samples
        </BoldText>

        <SamplesDisplay />

        <Text color='secondary'>
          Think about this as a big umbrella that group everything needed for you delivery the solution for your public!
        </Text>

        <Link to={`/new-project-onboarding`}>
          <ProjectButton>
            CREATE YOUR FIRST PROJECT
          </ProjectButton>
        </Link>

      </ComponentContainer>
    </ContentGrid>
  </Container>

)

export default WelcomeCard
