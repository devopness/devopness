import React, { useEffect, useState } from 'react'
import useLocation from 'src/hooks/useLocation'

import Card from '../../../components/Card'
import CardLoading from '../../../components/Card/Loading'

import { getColor } from '../../../helpers/theme'
import { useEnvironments } from '../../../redux/environments'

import { Container, Section, Grid } from './styled'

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
  const { navigate } = useLocation()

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

  useEffect(() => {
    if (Array.isArray(environments.data)) {
      const newEnvironmentsCardData: EnvironmentCardData[] = environments.data.map(
        (environment) => ({
          title: environment.name,
          subtitle: environment.type_human_readable || '',
          pathEdit: `/projects/${projectId}/environments/${environment.id}/edit/`,
          pathViewModules: `/projects/${projectId}/environments/${environment.id}/`,
        })
      )

      setEnvironmentCardData(newEnvironmentsCardData)
    }
  }, [environments.data])

  useEffect(() => {
    fetchEnvironmentsByProjectId()

    return function cleanupEnvironments() {
      resetEnvironmentsData()
    }
  }, [])

  return (
    <Container>
      <Section>
        <Grid>
          {environments.loading || !environments.data ? (
            [
              Array.from(Array(3)).map((_, index) => (
                <CardLoading key={`cardloading_${index}`} />
              )),
            ]
          ) : (
            <ListCards environmentsCardData={environmentsCardData} />
          )}
        </Grid>
      </Section>
    </Container>
  )
}

export default EnvironmentSummary
