import React, { useCallback, useEffect, useState } from 'react'

import { useProjects } from 'app/redux/projects'
import { useDeployments } from 'app/redux/deployments'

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
  const { openedProject, projects } = useProjects()
  const { projectDeployments } = useDeployments()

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

    if (Array.isArray(openedProject.data?.applications)) {
      const countingRelatedItems = handleCountingRelatedItems(openedProject.data.applications, model, compareParameter)
      return countingRelatedItems
    } else {
      return []
    }
  }, [openedProject.data?.applications])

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

    if (Array.isArray(openedProject.data?.environments)) {
      const countingRelatedItems = handleCountingRelatedItems(openedProject.data.environments, model, compareParameter)
      return countingRelatedItems
    } else {
      return []
    }
  }, [openedProject.data?.environments])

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
      counterTypes: [{
        label: 'Self Hosted',
        count: openedProject.data?.servers?.length || 0
      }]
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
      counterTypes: [{
        label: 'Services',
        count: openedProject.data?.services?.length || 0
      }]
    },
    {
      type: 'Keys',
      label: 'SSH Keys',
      pathRight: `ssh-keys/`,
      pathLeft: `ssh-keys/add/`,
      counterTypes: [{
        label: 'SSH Keys',
        count: openedProject.data?.ssh_keys?.length || 0
      }]
    },
    {
      type: 'Jobs',
      label: 'Cron Jobs',
      pathRight: `cronjobs/`,
      pathLeft: `cronjobs/add/`,
      counterTypes: [{
        label: 'Cron Jobs',
        count: openedProject.data?.cron_jobs?.length || 0
      }]
    },
    {
      type: 'Daemons',
      label: 'Daemons',
      pathRight: `daemons/`,
      pathLeft: `daemons/add/`,
      counterTypes: [{
        label: 'Daemons',
        count: openedProject.data?.daemons?.length || 0
      }]
    },
    {
      type: 'Rules',
      label: 'Network Rules',
      pathRight: `network/`,
      pathLeft: `network/add/`,
      counterTypes: [{
        label: 'Rules',
        count: openedProject.data?.network_rules?.length || 0
      }]
    },
  ]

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
