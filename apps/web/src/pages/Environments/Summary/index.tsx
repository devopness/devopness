import { SdkModels } from '@devopness/sdk-js'
import React, { useEffect, useState, useCallback } from 'react'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'

import { getColor } from 'src/helpers/theme'
import { useEnvironments } from 'src/redux/environments'

interface EnvironmentCardData {
  title: string
  subtitle: string
  pathEdit: string
  pathViewModules: string
}

interface EnvironmentProps {
  projectId: string
}

interface ListCardsProps {
  environmentsCardData: EnvironmentCardData[]
}

const ListCards = ({ environmentsCardData }: ListCardsProps) => {
  const { navigate }: NavigateHistoryProps = useLocation()

  const navigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  return (
    <React.Fragment>
      {environmentsCardData.map((environmentCardData: EnvironmentCardData) => (
        <Card
          key={environmentCardData.title}
          title={environmentCardData.title}
          subtitle={environmentCardData.subtitle}
          headerBackgroundColor={getColor('lightEnvironment')}
          avatarWrapperBackgroundColor={getColor('environment')}
          showActionButton
          showViewButton
          actionButton="edit"
          onClickAction={navigateTo(environmentCardData.pathEdit)}
          onClickView={navigateTo(environmentCardData.pathViewModules)}
          icon="cubes"
        />
      ))}
    </React.Fragment>
  )
}

const EnvironmentSummary = ({ projectId }: EnvironmentProps) => {
  const [environmentsCardData, setEnvironmentCardData] = useState<
    EnvironmentCardData[]
  >([])
  const {
    environments,
    fetchEnvironmentsByProjectId,
    resetEnvironmentsData,
  } = useEnvironments()
  const [, setPersistedProjectOnboarding] = usePersistedLocalStorage(
    '@project_on_boarding',
    'false'
  )

  const mountEnvironmentCardData = useCallback(
    (environments: SdkModels.Environment[]) => {
      const newEnvironmentsCardData: EnvironmentCardData[] = environments.map(
        (environment) => ({
          title: environment.name,
          subtitle: environment.type_human_readable || '',
          pathEdit: `/projects/${projectId}/environments/${environment.id}/edit/`,
          pathViewModules: `/projects/${projectId}/environments/${environment.id}/`,
        })
      )

      setEnvironmentCardData(newEnvironmentsCardData)
    },
    [setEnvironmentCardData]
  )

  const handleEnvironmentsData = (environments: SdkModels.Environment[]) => {
    mountEnvironmentCardData(environments)
  }

  useEffect(() => {
    if (environments.data) {
      handleEnvironmentsData(environments.data)
    }
  }, [environments.data])

  useEffect(() => {
    setPersistedProjectOnboarding('false')
    fetchEnvironmentsByProjectId()

    return function cleanupEnvironments() {
      resetEnvironmentsData()
    }
  }, [])

  return (
    <CardContainer>
      {environments.loading || !environments.data ? (
        [
          Array.from(Array(3)).map((_, index) => (
            <CardLoading key={`cardloading_${index}`} />
          )),
        ]
      ) : (
        <ListCards environmentsCardData={environmentsCardData} />
      )}
    </CardContainer>
  )
}

export default EnvironmentSummary
