import React, { useCallback, useEffect, useState } from 'react'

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
  const [isLoading, setIsLoading] = useState(true)

  const { cronJobs } = useCronJobs()
  const { servers, setServers } = useServers()
  const { environments } = useEnvironments()
  const { network } = useNetwork()
  const { sshKeys } = useSSHKeys()
  const { daemons } = useDaemons()
  const { openedProject, projects } = useProjects()
  const { projectDeployments } = useDeployments()
  const { fetchApplications, applications } = useApplications()
  const { services } = useServices()

  const zeroState = !(
    projectDeployments &&
    projectDeployments.data &&
    projectDeployments.data.length
  )

  const compareKey = useCallback((item, key, compareItem) => {
    return item[key] === compareItem[key]
  }, [])

  const handleCountingRelatedItems = (listItems, modelCallback, compareKeyCallback) => {
    if (listItems.length === 1) {
      return Array(modelCallback(listItems[0], 1))
    } else if (listItems.length > 1) {
      return listItems.reduce((previousValue, currentValue) => {
        if (Array.isArray(previousValue)) {
          const foundIndex = previousValue.findIndex(item => compareKeyCallback(item, currentValue))

          if (foundIndex > -1) {
            const count = previousValue[foundIndex].count + 1

            previousValue[foundIndex] = modelCallback(currentValue, count)

            return previousValue
          }

          return [...previousValue, modelCallback(currentValue, 1)]
        }

        if (compareKeyCallback(previousValue, currentValue)) {
          return [modelCallback(currentValue, 2)]
        }

        return [modelCallback(previousValue, 1), modelCallback(currentValue, 1)]
      })
    }
    return []
  }

  const getApplicationsCounter = useCallback(() => {
    const model = (currentParam, count) => {
      return ({
        label: `${currentParam.programming_language}/${currentParam.framework}`,
        programming_language: currentParam.programming_language,
        framework: currentParam.framework,
        count
      })
    }

    const compareParameter = (item, compareValue) => {
      const isProgrammingLanguageEqual = compareKey(item, 'programming_language', compareValue)
      const isFrameworkEqual = compareKey(item, 'framework', compareValue)
      return isProgrammingLanguageEqual && isFrameworkEqual
    }

    if (Array.isArray(applications.data)) {
      const countingRelatedItems = handleCountingRelatedItems(applications.data, model, compareParameter)
      return countingRelatedItems
    } else {
      return []
    }
  }, [applications?.data])

  const getCount = (model, label) => {
    return model?.data?.length
      ? [{ label: label, count: model.data.length }]
      : []
  }

  const getCountEnvironments = useCallback(() => {
    const model = (currentParam, count) => ({
      label: currentParam.type_human_readable,
      type: currentParam.type,
      count
    })

    const compareParameter = (item, compareValue) => {
      const isTypeEqual = compareKey(item, 'type', compareValue)
      return isTypeEqual
    }

    if (Array.isArray(environments.data)) {
      const countingRelatedItems = handleCountingRelatedItems(environments?.data, model, compareParameter)
      return countingRelatedItems
    } else {
      return []
    }
  }, [environments?.data?.length])

  const schema = [
    {
      type: 'Env',
      label: 'Environments',
      pathRight: `environments/`,
      pathLeft: `environments/add/`,
      counterTypes: getCountEnvironments()
    },
    {
      type: 'machines',
      label: 'server',
      pathRight: `servers/`,
      pathLeft: `servers/add/`,
      counterTypes: getCount(servers, 'Self Hosted')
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
      counterTypes: getCount(services, 'Services')
    },
    {
      type: 'Keys',
      label: 'SSH Keys',
      pathRight: `ssh-keys/`,
      pathLeft: `ssh-keys/add/`,
      counterTypes: getCount(sshKeys, 'SSH Keys')
    },
    {
      type: 'Jobs',
      label: 'Cron Jobs',
      pathRight: `cronjobs/`,
      pathLeft: `cronjobs/add/`,
      counterTypes: getCount(cronJobs, 'Cron Jobs')
    },
    {
      type: 'Daemons',
      label: 'Daemons',
      pathRight: `daemons/`,
      pathLeft: `daemons/add/`,
      counterTypes: getCount(daemons, 'Daemons')
    },
    {
      type: 'Rules',
      label: 'Network Rules',
      pathRight: `network/`,
      pathLeft: `network/add/`,
      counterTypes: getCount(network, 'Rules')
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
      setIsLoading(projects.loading)
    }, 1000)
    return () => {
      clearTimeout(debouncer)
    }
  }, [projects.loading])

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
          <Title className='translate'>Last deployments</Title>
        </TitleContainer>
        <TableContainer>
          <Table className='translate'>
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
