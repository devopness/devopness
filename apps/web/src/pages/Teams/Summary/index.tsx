import React, { useCallback, useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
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
import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeamList from 'src/services/hooks/teamList'
import int from 'src/utils/int'

const EMPTY_TEAMS = getImageAssetURLFor('empty-teams.svg')

interface TeamCardData {
  title: string
  pathViewModules: string
}

interface TeamProps {
  projectId: string
}

interface ListCardsProps {
  teamsCardData: TeamCardData[]
}

function ListCards({ teamsCardData }: ListCardsProps) {
  const { navigate }: NavigateHistoryProps = useLocation()

  const navigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  return (
    <React.Fragment>
      {teamsCardData.map((teamCardData: TeamCardData) => (
        <Card
          avatarWrapperBackgroundColor={getColor('tailwind.fuchsia.600')}
          headerBackgroundColor={getColor('lightTeams')}
          headerBorderBottomColor={getColor('tailwind.fuchsia.600')}
          hideSubtitle
          icon="mdGroup"
          key={teamCardData.title}
          onClickView={navigateTo(teamCardData.pathViewModules)}
          showViewButton
          title={teamCardData.title}
        />
      ))}
    </React.Fragment>
  )
}

function TeamSummary({ projectId }: TeamProps) {
  const { navigate } = useLocation()
  const [
    teamsCardData,
    setTeamCardData,
  ] = useState<TeamCardData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const { teams, isLoading: isTeamsLoading } = useBreadcrumbState(
    useTeamList(int(projectId), currentPage)
  )
  const { data: project, isLoading: isLoadingProject } = useProject(
    int(projectId),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])
  useEffect(() => {
    if (teams?.pageCount) {
      setPageCount(teams.pageCount)
    }
  }, [
    setPageCount,
    teams?.pageCount,
  ])

  const [
    persistedProjectOnboarding,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')

  const mountTeamCardData = useCallback(
    (teams: SdkModels.Team[] | undefined) => {
      const newTeamsCardData =
        teams?.map((team) => ({
          title: team.name,
          pathViewModules: path.join('/projects', projectId, '/teams', String(team.id)),
        })) || []

      setTeamCardData(newTeamsCardData)
    },
    [
      projectId,
    ]
  )

  const handleTeamsData = (teams: SdkModels.Team[] | undefined) => {
    mountTeamCardData(teams || [])
  }

  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  useEffect(() => {
    if (teams?.data) {
      handleTeamsData(teams?.data)
    }
  }, [
    teams?.data,
  ])

  useEffect(() => {
    if (projectOnBoarding) {
      setPersistedProjectOnboarding('false')
    }
  }, [
    projectOnBoarding,
  ])

  return (
    <>
      <IF
        condition={
          isTeamsLoading ||
          isLoadingProject ||
          isLoadingProfile ||
          (Array.isArray(teams?.data) && teams?.data.length > 0)
        }
        component={
          <>
            <CardContainer>
              {(isTeamsLoading || isLoadingProject || isLoadingProfile) && [
                Array.from(Array(3)).map((_, index) => (
                  <CardLoading key={`cardloading_${index}`} />
                )),
              ]}
              {!isTeamsLoading && !isLoadingProject && !isLoadingProfile && (
                <ListCards teamsCardData={teamsCardData} />
              )}
            </CardContainer>
            {teams?.pageCount > 1 && <Pagination {...pagination} />}
          </>
        }
      />

      <IF
        condition={
          !isTeamsLoading &&
          !isLoadingProject &&
          !isLoadingProfile &&
          Array.isArray(teams?.data) &&
          teams.data.length === 0
        }
        component={<EmptyData image={EMPTY_TEAMS} />}
      />
    </>
  )
}

export default TeamSummary
