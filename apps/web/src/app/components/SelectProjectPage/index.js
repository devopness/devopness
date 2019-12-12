
import React from 'react'

import Card from 'app/components/core/Card'

import {
  ComponentContainer,
  GridContainer,
  TitleContainer,
  Title,
} from './styled'

const WelcomeCard = () => (
  <ComponentContainer>
    <TitleContainer>
      <Title>All Projects</Title>
    </TitleContainer>
    <GridContainer>
      <Card variant='projectMiniCard' index={0} title='Teste 1' />
      <Card variant='projectMiniCard' index={1} title='Teste 2' />
      <Card variant='projectMiniCard' index={2} title='Teste 3' />
      <Card variant='projectMiniCard' index={3} title='Teste 4' />
      <Card variant='projectMiniCard' index={4} title='Teste 5' />
      <Card variant='projectMiniCard' index={5} title='Teste 6' />
      <Card variant='projectMiniCard' index={6} title='Teste 7' />
      <Card variant='projectMiniCard' index={7} title='Teste 8' />
      <Card variant='projectMiniCard' index={8} title='Teste 9' />
      <Card variant='projectMiniCard' index={9} title='Teste 10' />
      <Card variant='projectMiniCard' index={10} title='Teste 11' />
      <Card variant='projectMiniCard' index={11} title='Teste 12' />
      <Card variant='projectMiniCard' index={12} title='Teste 13' />
      <Card variant='projectMiniCard' />
    </GridContainer>
  </ComponentContainer>
)

export default WelcomeCard
