import React, { useEffect, useState, useCallback } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'
import path from 'path'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import EmptyData from 'src/components/EmptyData'
import Pagination from 'src/components/Pagination'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { IF } from 'src/helpers/conditions'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useEnvironments from 'src/services/hooks/environments'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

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

function ListCards({ environmentsCardData }: ListCardsProps) {
  const { navigate } = useLocation()

  const navigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  return (
    <React.Fragment>
      {environmentsCardData.map(
        (environmentCardData: EnvironmentCardData, key) => (
          <Card
            id={`environment_card_${key}`}
            key={environmentCardData.title}
            title={environmentCardData.title}
            subtitle={environmentCardData.subtitle}
            avatarWrapperBackgroundColor={getColor('tailwind.orange.600')}
            headerBackgroundColor={getColor('lightEnvironment')}
            headerBorderBottomColor={getColor('tailwind.orange.600')}
            showViewButton
            onClickView={navigateTo(environmentCardData.pathViewModules)}
            icon="cubes"
          />
        )
      )}
    </React.Fragment>
  )
}

function EnvironmentSummary({ projectId }: EnvironmentProps) {
  const [
    environmentsCardData,
    setEnvironmentCardData,
  ] = useState<EnvironmentCardData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()

  const { location } = useLocation()
  const { data: project, isLoading: isProjectLoading } = useProject(
    Number(projectId)
  )
  const { profile: currentUser, isLoading: isProfileLoading } = useProfile()
  const isLoading = isProjectLoading || isProfileLoading
  const isCurrentUserProjectOwner =
    currentUser?.id === project?.created_by_user?.id
  const isUserOnArchivedEnvironmentListRoute =
    location.pathname.includes('archived')
  const shouldGetArchivedEnvironments =
    isUserOnArchivedEnvironmentListRoute && isCurrentUserProjectOwner
  const shouldRedirectUser =
    !isLoading &&
    !!currentUser &&
    !!project &&
    isUserOnArchivedEnvironmentListRoute &&
    !shouldGetArchivedEnvironments

  const environments = useBreadcrumbState(
    useEnvironments({
      projectId: int(projectId),
      page: currentPage ?? undefined,
      getArchivedEnvironments: shouldGetArchivedEnvironments,
    })
  )

  useEffect(() => {
    if (environments.pageCount) {
      setPageCount(environments.pageCount)
    }
  }, [
    environments.pageCount,
  ])

  const [
    persistedProjectOnboarding,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')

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
    [
      setEnvironmentCardData,
    ]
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
  }, [
    environments.data,
  ])

  useEffect(() => {
    if (projectOnBoarding) {
      setPersistedProjectOnboarding('false')
    }
  }, [
    projectOnBoarding,
  ])

  if (shouldRedirectUser) {
    return (
      <Redirect
        noThrow
        to={path.join('/', 'projects', projectId, 'environments')}
        replace
      />
    )
  }

  return (
    <>
      <IF
        condition={
          environments.isLoading ||
          (Array.isArray(environments.data) && environments.data.length > 0)
        }
        component={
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
        component={
          <EmptyData
            image={EMPTY_ENVIRONMENTS}
            message={`This project has no ${
              isUserOnArchivedEnvironmentListRoute ? 'archived' : 'active'
            } environments`}
          />
        }
      />
    </>
  )
}

export default EnvironmentSummary
