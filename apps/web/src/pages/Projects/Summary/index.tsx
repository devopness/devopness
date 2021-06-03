import React, { useEffect } from 'react'

import Card from 'src/components/Card'
import CardContainer from 'src/components/Container/Card'
import CardLoading from 'src/components/Card/Loading'

import { useProjects } from 'src/app/redux/projects'

import useLocation from 'src/hooks/useLocation'
import { getMiniCardBackground } from 'src/helpers/theme'

interface ProjectInterface {
  name: string
  id: number
  logo_url: string
  updated_at: string
}

interface ListCardsProps {
  projects: ProjectInterface[]
}

const ListCards = ({ projects }: ListCardsProps) => {
  const { navigate } = useLocation()

  const handleOpenProject = (projectId: number) => () => {
    navigate(`../projects/${projectId}/environments/`)
  }
  const handleEditProject = (projectId: number) => () => {
    navigate(`../projects/${projectId}/edit/`)
  }

  return (
    <React.Fragment>
      {projects.map((project: ProjectInterface, key: number) => (
        <Card
          key={project.name}
          title={project.name}
          avatarWrapperBackgroundColor={getMiniCardBackground(key)}
          onClickView={handleOpenProject(project.id)}
          onClickAction={handleEditProject(project.id)}
          actionButton="edit"
          hideSubtitle
          showViewButton
          showActionButton
        />
      ))}
    </React.Fragment>
  )
}

const Summary = () => {
  const { projects } = useProjects()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <CardContainer>
      {projects.loading || projects.data === null ? (
        [
          Array.from(Array(3)).map((_, index) => (
            <CardLoading key={`cardloading_${index}`} />
          )),
        ]
      ) : (
        <ListCards projects={projects.data} />
      )}
    </CardContainer>
  )
}

export default Summary
