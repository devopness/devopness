import React, { useEffect } from 'react'

import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { useTasks } from 'app/redux/tasks'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useProcesses } from 'app/redux/processes'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useNetwork } from 'app/redux/network'

import Card from 'app/components/core/Card'
import Button from 'app/components/core/Button'
import DeploymentsTable from './DeploymentsTable'
import DeploymentsZeroSate from './DeploymentsNoState'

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
  const { projectDeployments } = useDeployments()
  const { tasks } = useTasks()
  const { sshKeys } = useSSHKeys()
  const { processes } = useProcesses()
  const { network } = useNetwork()
  const { fetchApplications, applications } = useApplications()

  const zeroState = !(projectDeployments && projectDeployments.data && projectDeployments.data.length > 0)
  const {
    openedProject,
  } = useProjects()

  const getServerCounterTypes = () => {
    const listLength = serversList && serversList.data && serversList.data.length
    return listLength
      ? [{
        label: 'Self Hosted',
        count: serversList.data.length
      }]
      : []
  }

  const getApplicationsCounter = () => {
    const frameworkCounter = {}

    if (applications && applications.data && applications.data.length) {
      const frameworksList = applications.data
        .map(app => app.framework)

      for (const framework of frameworksList) {
        const currentCounter = frameworkCounter[framework] || 0
        frameworkCounter[framework] = currentCounter + 1
      }
    }

    const appCounter = Object.entries(frameworkCounter)
      .map(([key, value]) => ({
        label: key,
        count: value
      })
      )
    return appCounter
  }

  const getTasksCounter = () =>
    tasks &&
      tasks.data &&
      tasks.data.length > 0
      ? [{ label: 'Tasks', count: tasks.data.length }] : []

  const getSshKeysCounter = () =>
    sshKeys &&
      sshKeys.data &&
      sshKeys.data.length > 0
      ? [{ label: 'SSH Keys', count: sshKeys.data.length }] : []

  const getProcessesCounter = () =>
    processes &&
      processes.data &&
      processes.data.length > 0
      ? [{ label: 'Background Processes', count: processes.data.length }] : []

  const getNetworkCounter = () =>
    network &&
      network.data &&
      network.data.length > 0
      ? [{ label: 'Rules', count: network.data.length }] : []

  const schema = [
    {
      type: 'machines',
      label: 'server',
      pathRight: `servers/`,
      pathLeft: `servers/new/`,
      counterTypes: getServerCounterTypes()
    },
    {
      type: 'Apps',
      label: 'Applications',
      pathRight: `applications/`,
      pathLeft: `applications/new/`,
      counterTypes: getApplicationsCounter()
    },
    {
      type: 'Database',
      label: 'Database',
      counterTypes: []
    },
    {
      type: 'Keys',
      label: 'SSH Keys',
      pathRight: `ssh-keys/`,
      pathLeft: `ssh-keys/new/`,
      counterTypes: getSshKeysCounter()
    },
    {
      type: 'Tasks',
      label: 'Tasks',
      pathRight: `tasks/`,
      pathLeft: `tasks/new/`,
      counterTypes: getTasksCounter()
    },
    {
      type: 'Daemons',
      label: 'Background process',
      pathRight: `processes/`,
      pathLeft: `processes/new/`,
      counterTypes: getProcessesCounter()
    },
    {
      type: 'Rules',
      label: 'Network / Rede',
      pathRight: `network/`,
      pathLeft: `network/new/`,
      counterTypes: getNetworkCounter()
    },
  ]

  useEffect(() => { // TODO add a listen for all need changes on openenedId
    openedProject.id &&
      !applications.data &&
      !applications.loading &&
      fetchApplications(openedProject.id)
  }, [openedProject.id])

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
            {
              zeroState
                ? <DeploymentsZeroSate />
                : <DeploymentsTable data={projectDeployments.data} />}
          </Table>
        </TableContainer>
      </Section>

    </ComponentContainer>
  )
}
export default ProjectSummary
