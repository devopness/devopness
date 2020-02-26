import React, { useEffect } from 'react'
import { useParams } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'

import Card from 'app/components/core/Card'
import Button from 'app/components/core/Button'
import ProjectsTable from './ProjectsTable'

import editProject from 'assets/images/edit_project_black.svg'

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

const ProjectSummary = () => {
  const { serversList } = useServers()
  const params = useParams()
  const { projectsList, selectProject } = useProjects()

  useEffect(() => {
    if (params.projectId) {
      // set openedProject by URL
      const { index } = projectsList
        .map(({ id }, index) => ({ id: id.toString(), index }))
        .filter(({ id }) => id === params.projectId)[0]
      selectProject(index)
    }
  }, [])

  const getServerCounterTypes = () => {
    const listLength = serversList && serversList.data && serversList.data.length
    return listLength
      ? [{
        label: 'Self Hosted',
        count: serversList.data.length
      }]
      : []
  }
  const schema = [
    {
      type: 'machines',
      label: 'server',
      pathRight: `${location.pathname}/servers`,
      counterTypes: getServerCounterTypes()
    },
    {
      type: 'Apps',
      label: 'Applications',
      pathLeft: '/applications',
      pathRight: '/applications',
      counterTypes: []
    },
    {
      type: 'Database',
      label: 'Database',
      counterTypes: []
    },
    {
      type: 'Keys',
      label: 'SSH Keys',
      pathLeft: '/ssh-keys',
      pathRight: '/ssh-keys',
      counterTypes: []
    },
    {
      type: 'Tasks',
      label: 'Tasks',
      counterTypes: []
    },
    {
      type: 'Daemons',
      label: 'Background process',
      counterTypes: []
    },
  ]
  return (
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
            schema.map((cardData, index) => (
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
            <ProjectsTable />
          </Table>
        </TableContainer>
      </Section>

    </ComponentContainer>
  )
}
export default ProjectSummary
