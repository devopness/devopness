import React, { useEffect } from 'react'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import { getColor } from 'src/helpers/theme'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

export interface DashboardProjectsProps {
  projectId: number
}

const Dashboard = ({ projectId }: DashboardProjectsProps) => {
  const { navigate } = useLocation()
  const { data: project, isLoading: loading } = useProject(int(projectId), {
    revalidateOnFocus: true,
  })
  const { profile } = useProfile({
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

  return (
    <>
      {loading || !project ? (
        <CardContainer>
          {[
            Array.from(Array(3)).map((_, index) => (
              <CardLoading key={`cardloading_${index}`} />
            )),
          ]}
        </CardContainer>
      ) : (
        <CardContainer>
          <Card
            key="environments"
            title="Environments"
            avatarWrapperBackgroundColor={getColor('tailwind.orange.600')}
            actionButton="add"
            showViewButton
            onClickAction={() =>
              navigate(`/projects/${projectId}/environments/add/`)
            }
            onClickView={() => navigate(`/projects/${projectId}/environments/`)}
            showActionButton
            headerBackgroundColor={getColor('lightEnvironment')}
            headerBorderBottomColor={getColor('tailwind.orange.600')}
            icon="cubes"
            hideSubtitle
          />
          <Card
            key="teams"
            title="Teams"
            icon="mdGroup"
            headerBackgroundColor={getColor('lightTeams')}
            headerBorderBottomColor={getColor('tailwind.fuchsia.600')}
            avatarWrapperBackgroundColor={getColor('tailwind.fuchsia.600')}
            actionButton="add"
            showViewButton
            onClickAction={() => navigate(`/projects/${projectId}/teams/add/`)}
            onClickView={() => navigate(`/projects/${projectId}/teams/`)}
            showActionButton
            hideSubtitle
          />
          <Card
            key="roles"
            title="Roles"
            icon="filledCheck"
            headerBackgroundColor={getColor('lightRoles')}
            headerBorderBottomColor={getColor('tailwind.cyan.450')}
            avatarWrapperBackgroundColor={getColor('tailwind.cyan.450')}
            actionButton="add"
            showViewButton
            onClickAction={() => navigate(`/projects/${projectId}/roles/add/`)}
            onClickView={() => navigate(`/projects/${projectId}/roles/`)}
            showActionButton
            hideSubtitle
          />
        </CardContainer>
      )}
    </>
  )
}

export default Dashboard
