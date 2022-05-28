import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import Card from 'src/components/Card'
import CardContainer from 'src/components/Container/Card'
import CardLoading from 'src/components/Card/Loading'
import { useProfile } from 'src/app/redux/profile'

import useProjects from 'src/services/hooks/projects'

import useLocation from 'src/hooks/useLocation'
import { getMiniCardBackground } from 'src/helpers/theme'

interface ListCardsProps {
  projects: SdkModels.ProjectRelation[]
}

const ListCards = ({ projects }: ListCardsProps) => {
  const { navigate } = useLocation()
  const { profile } = useProfile()

  const currentUser: SdkModels.User | null = profile.data

  const handleOpenProject = (projectId: number) => () => {
    navigate(`../projects/${projectId}/environments/`)
  }
  const handleEditProject = (projectId: number) => () => {
    navigate(`../projects/${projectId}/edit/`)
  }

  return (
    <React.Fragment>
      {projects.map((project: SdkModels.ProjectRelation, key: number) => (
        <Card
          key={project.name}
          title={project.name}
          subtitle={`Owner: ${project.created_by_user?.name}`}
          avatarWrapperBackgroundColor={getMiniCardBackground(key)}
          onClickView={handleOpenProject(project.id)}
          onClickAction={handleEditProject(project.id)}
          actionButton="edit"
          showViewButton
          showActionButton={project.created_by_user?.id === currentUser?.id}
        />
      ))}
    </React.Fragment>
  )
}

const Summary = () => {
  const { projects, loading } = useProjects()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <CardContainer>
      {loading || !projects ? (
        [
          Array.from(Array(3)).map((_, index) => (
            <CardLoading key={`cardloading_${index}`} />
          )),
        ]
      ) : (
        <ListCards projects={projects} />
      )}
    </CardContainer>
  )
}

export default Summary
