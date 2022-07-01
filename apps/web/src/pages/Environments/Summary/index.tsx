import { SdkModels } from '@devopness/sdk-js'
import React, { useEffect, useState, useCallback } from 'react'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import EmptyData from 'src/components/EmptyData'
import Pagination from 'src/components/Pagination'

import { IF } from 'src/helpers/conditions'
import { getColor } from 'src/helpers/theme'

import usePagination from 'src/hooks/usePagination'
import useEnvironments from 'src/services/hooks/environments'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { getImageAssetURLFor } from 'src/helpers/assets'

const EMPTY_ENVIRONMENTS = getImageAssetURLFor('environments_module.svg')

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
  const isProjectOwner = useIsProjectOwner()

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
          avatarWrapperBackgroundColor={getColor('environment')}
          headerBackgroundColor={getColor('lightEnvironment')}
          headerBorderBottomColor={getColor('environment')}
          showActionButton={isProjectOwner}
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
  const { pagination, currentPage, setPageCount } = usePagination()
  const environments = useBreadcrumbState(
    useEnvironments(projectId, currentPage)
  )

  useEffect(() => {
    if (environments.pageCount) {
      setPageCount(environments.pageCount)
    }
  }, [environments.pageCount])

  const [persistedProjectOnboarding, setPersistedProjectOnboarding] =
    usePersistedLocalStorage('@project_on_boarding', 'false')

  const mountEnvironmentCardData = useCallback(
    (environments: SdkModels.EnvironmentRelation[] | undefined) => {
      const newEnvironmentsCardData: EnvironmentCardData[] =
        environments?.map((environment) => ({
          title: environment.name,
          subtitle: environment.type_human_readable || '',
          pathEdit: `/projects/${projectId}/environments/${environment.id}/edit/`,
          pathViewModules: `/projects/${projectId}/environments/${environment.id}/`,
        })) || []

      setEnvironmentCardData(newEnvironmentsCardData)
    },
    [setEnvironmentCardData]
  )

  const handleEnvironmentsData = (
    environments: SdkModels.EnvironmentRelation[] | undefined
  ) => {
    mountEnvironmentCardData(environments || [])
  }

  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  useEffect(() => {
    if (environments.data) {
      handleEnvironmentsData(environments?.data)
    }
  }, [environments.data])

  useEffect(() => {
    if (projectOnBoarding) {
      setPersistedProjectOnboarding('false')
    }
  }, [projectOnBoarding])
  return (
    <>
      <IF
        condition={
          environments.isLoading ||
          (Array.isArray(environments.data) && environments.data.length > 0)
        }
        conponent={
          <>
            <CardContainer>
              {environments.isLoading && [
                Array.from(Array(3)).map((_, index) => (
                  <CardLoading key={`cardloading_${index}`} />
                )),
              ]}
              {!environments.isLoading && (
                <ListCards environmentsCardData={environmentsCardData} />
              )}
            </CardContainer>
            {environments.pageCount > 1 && <Pagination {...pagination} />}
          </>
        }
      />

      <IF
        condition={
          !environments.isLoading &&
          Array.isArray(environments.data) &&
          environments.data.length === 0
        }
        conponent={<EmptyData image={EMPTY_ENVIRONMENTS} />}
      />
    </>
  )
}

export default EnvironmentSummary
