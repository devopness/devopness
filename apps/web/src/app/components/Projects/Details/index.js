import React, { useEffect, useState } from 'react'
import { useProjects } from 'app/redux/projects'
import { useEnvironments } from 'app/redux/environments'
import { useServers } from '../../../../redux/servers'
import { useCronJobs } from 'app/redux/cron-jobs'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useDaemons } from 'app/redux/daemons'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useNetwork } from 'app/redux/network'
import { useServices } from '../../../../redux/services'

import Card from 'app/components/core/Card'
import DeploymentsTable from './DeploymentsTable'
import DeploymentsZeroSate from './DeploymentsNoState'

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
  const { cronJobs } = useCronJobs()
  const { servers, setServers } = useServers()
  const { environments } = useEnvironments()
  const { network } = useNetwork()
  const { sshKeys } = useSSHKeys()
  const { daemons } = useDaemons()
  const { openedProject, loading } = useProjects()
  const { projectDeployments } = useDeployments()
  const { fetchApplications, applications } = useApplications()
  const { services } = useServices()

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

  const getCountOfEnvironments = ({ data }) => {
    const environmentTypes = [
      { type: 'testing', label: 'Testing' },
      { type: 'staging', label: 'Staging' },
      { type: 'production', label: 'Production' }
    ]

    const counter = () => {
      const countByType = (type) => (data.filter(item => (item.type === type)).length)

      return (
        environmentTypes
          .map(({ type, label }) => ({ label, count: countByType(type) }))
          .filter(environment => (environment.count > 0))
      )
    }

    return data ? counter() : []
  }

  const schema = [
    {
      type: 'Env',
      label: 'Environments',
      pathRight: `environments/`,
      pathLeft: `environments/add/`,
      counterTypes: getCountOfEnvironments(environments)
    },
    {
      type: 'machines',
      label: 'server',
      pathRight: `servers/`,
      pathLeft: `servers/add/`,
      counterTypes: getCounter(servers, 'Self Hosted')
    },
    {
      type: 'Apps',
      label: 'Applications',
      pathRight: `applications/`,
      pathLeft: `applications/add/`,
      counterTypes: getApplicationsCounter()
    },
    {
      type: 'Services',
      label: 'Services',
      pathRight: `services/`,
      pathLeft: `services/add/`,
      counterTypes: getCounter(services, 'Services')
    },
    {
      type: 'Keys',
      label: 'SSH Keys',
      pathRight: `ssh-keys/`,
      pathLeft: `ssh-keys/add/`,
      counterTypes: getCounter(sshKeys, 'SSH Keys')
    },
    {
      type: 'Jobs',
      label: 'Cron Jobs',
      pathRight: `cronjobs/`,
      pathLeft: `cronjobs/add/`,
      counterTypes: getCounter(cronJobs, 'Cron Jobs')
    },
    {
      type: 'Daemons',
      label: 'Daemons',
      pathRight: `daemons/`,
      pathLeft: `daemons/add/`,
      counterTypes: getCounter(daemons, 'Daemons')
    },
    {
      type: 'Rules',
      label: 'Network Rules',
      pathRight: `network/`,
      pathLeft: `network/add/`,
      counterTypes: getCounter(network, 'Rules')
    },
  ]

  useEffect(() => { // TODO add a listen for all need changes on openenedId
    openedProject.id &&
      !applications.data &&
      !applications.loading &&
      fetchApplications(openedProject.id)
  }, [openedProject.id])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      setIsLoading(loading.project)
    }, 1000)
    return () => { clearTimeout(debouncer) }
  }, [loading?.project])

  useEffect(() => {
    window.scrollTo(0, 0)
    return () => {
      setServers([])
    }
  }, [])

  return (
    <ComponentContainer>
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
            <DeploymentsTable data={!isLoading && !projectDeployments.loading && projectDeployments.data} />
            {
              (zeroState || isLoading) &&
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
