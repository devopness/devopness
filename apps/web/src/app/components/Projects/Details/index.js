import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { useTasks } from 'app/redux/tasks'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useProcesses } from 'app/redux/processes'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useNetwork } from 'app/redux/network'

import SubMenu from 'app/components/core/SubMenu'
import Card from 'app/components/core/Card'
import DeploymentsTable from './DeploymentsTable'
import DeploymentsZeroSate from './DeploymentsNoState'

import editProject from 'assets/images/edit_project_black.svg'
import {
  ComponentContainer,
  GridContainer,
  TableContainer,
  Table,
  Title,
  TitleContainer,
  GridItem,
  Section,
  ZeroStateContainer,
} from './styled'

const ProjectSummary = () => {
  const { tasks } = useTasks()
  const { servers } = useServers()
  const { network } = useNetwork()
  const { sshKeys } = useSSHKeys()
  const { processes } = useProcesses()
  const { openedProject, loading } = useProjects()
  const { projectDeployments } = useDeployments()
  const { fetchApplications, applications } = useApplications()

  const [isLoading, setIsLoading] = useState(true)

  const zeroState = !(
    projectDeployments &&
    projectDeployments.data &&
    projectDeployments.data.length
  )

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

  const getCounter = (model, label) => {
    return model?.data && model.data.length
      ? [{ label: label, count: model.data.length }]
      : []
  }

  const schema = [
    {
      type: 'machines',
      label: 'server',
      pathRight: `servers/`,
      pathLeft: `servers/new/`,
      counterTypes: getCounter(servers, 'Self Hosted')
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
      counterTypes: getCounter(sshKeys, 'SSH Keys')
    },
    {
      type: 'Tasks',
      label: 'Tasks',
      pathRight: `tasks/`,
      pathLeft: `tasks/new/`,
      counterTypes: getCounter(tasks, 'Tasks')
    },
    {
      type: 'Daemons',
      label: 'Background process',
      pathRight: `processes/`,
      pathLeft: `processes/new/`,
      counterTypes: getCounter(processes, 'Background Processes')
    },
    {
      type: 'Rules',
      label: 'Network / Rede',
      pathRight: `network/`,
      pathLeft: `network/new/`,
      counterTypes: getCounter(network, 'Rules')
    },
  ]

  useEffect(() => { // TODO add a listen for all need changes on openenedId
    openedProject.id &&
      !applications.data &&
      !applications.loading &&
      fetchApplications(openedProject.id)
  }, [openedProject.id])

  const menu = {
    titles: [
      'Summary'
    ],
    buttons: [
      {
        label: 'Edit Project',
        icon: <img src={editProject} />,
        variant: 'icon',
        onClick: () => navigate('edit/')

      }
    ]
  }
  useEffect(() => {
    const debouncer = setTimeout(() => {
      setIsLoading(loading.project)
    }, 500)
    return () => { clearTimeout(debouncer) }
  }, [loading])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!servers.loading && !servers.data.length) {
      const debounce = setTimeout(() => navigate('servers/new/'), 500)
      return () => clearTimeout(debounce)
    }
  }, [servers])

  return (
    <ComponentContainer>
      <SubMenu menu={menu} />
      <Section>
        <GridContainer>
          {
            schema.map((cardData, index) => (
              <GridItem key={cardData.label + index}>
                <Card variant={'dashboardCard'} data={cardData} isLoading={isLoading} />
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
            <DeploymentsTable data={projectDeployments.data} />
            {
              zeroState &&
              <ZeroStateContainer>

                <DeploymentsZeroSate />
              </ZeroStateContainer>
            }
          </Table>
        </TableContainer>
      </Section>

    </ComponentContainer>
  )
}
export default ProjectSummary
