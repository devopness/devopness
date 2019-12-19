import React from 'react'

import Card from 'app/components/core/Card'
import Button from 'app/components/core/Button'

import DeploymentsTable from './DeploymentsTable'

import editProject from 'assets/images/edit_project.svg'

import {
  ButtonsContainer,
  ComponentContainer,
  GridContainer,
  TableContainer,
  Table,
  Title,
  TitleContainer,
  GridItem,
  SummaryHeader,
  Section,
} from './styled'

const mockData = [
  {
    type: 'machine',
    label: 'server',
    counterTypes: [
      {
        type: 'a type1',
        label: 'Aws',
        count: 3,
      },
      {
        type: 'a type2',
        label: 'Digital Ocean',
        count: 1,
      },
      {
        type: 'a type3',
        label: 'Self Hosting',
        count: 2,
      },
    ]
  },
  {
    type: 'apps',
    label: 'Web Applications',
    counterTypes: [
      {
        type: 'a type1',
        label: 'Vanila',
        count: 3,
      },
      {
        type: 'a type2',
        label: 'Laravel',
        count: 1,
      },
      {
        type: 'a type3',
        label: 'Python',
        count: 2,
      },
      {
        type: 'a type3',
        label: 'Django',
        count: 1,
      },
    ]
  },
  {
    type: 'Data base',
    label: 'Data base',
    counterTypes: [
      {
        type: 'a type3',
        label: 'MySql',
        count: 1,
      },
    ]
  },
  {
    type: 'keys',
    label: 'Credentials',
    counterTypes: []
  },
]

const ProjectSummary = () => (
  <ComponentContainer>
    <Section>

      <TitleContainer>

        <SummaryHeader>
          <Title>
            Summary
          </Title>
          <ButtonsContainer>
            <Button
              icon={<img src={editProject} />}
              variant='icon'
              small
            >
              Edit Project
            </Button>
            <Button small >
              Your Page
            </Button>
          </ButtonsContainer>
        </SummaryHeader>
      </TitleContainer>

      <GridContainer>
        {
          mockData.map((cardData, index) => (
            <GridItem key={cardData.label + index}>
              <Card variant={'dashboardCard'} data={cardData} />
            </GridItem>
          ))
        }

      </GridContainer>
    </Section>
    <Section>

      <TitleContainer>
        <Title>Last deployments</Title>
      </TitleContainer>

      <TableContainer>
        <Table>
          <DeploymentsTable />
        </Table>
      </TableContainer>
    </Section>

  </ComponentContainer>
)

export default ProjectSummary
