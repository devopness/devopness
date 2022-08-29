import React, { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { useProfile } from 'src/app/redux/profile'
import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import Pagination from 'src/components/Pagination'
import { getMiniCardBackground } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useProjects from 'src/services/hooks/projects'

interface ListCardsProps {
  projects: SdkModels.ProjectRelation[]
}

const ListCards = ({ projects }: ListCardsProps) => {
  const { navigate } = useLocation()
  const { profile } = useProfile()

  const currentUser: SdkModels.User | null = profile.data

  const handleOpenProject = (projectId: number) => () => {
    const project = projects.find((element) => element.id === projectId)

    currentUser?.id === project?.created_by_user?.id
      ? navigate(`/projects/${projectId}/`)
      : navigate(`/projects/${projectId}/environments/`)
  }
  const handleEditProject = (projectId: number) => () => {
    navigate(`/projects/${projectId}/edit/`)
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
  const { pagination, currentPage, setPageCount } = usePagination()
  const { projects, isLoading, pageCount } = useBreadcrumbState(
    useProjects(currentPage)
  )
  const { navigate }: NavigateHistoryProps = useLocation()

  const [persistedProjectOnboarding, setPersistedProjectOnboarding] =
    usePersistedLocalStorage('@project_on_boarding', 'false')
  useEffect(() => {
    if (pageCount) {
      setPageCount(pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageCount])
  useEffect(() => {
    const projectOnBoarding = persistedProjectOnboarding.includes('true')

    if (!isLoading && projects) {
      const emptyProjects = pageCount === 1 && projects.length === 0
      if (emptyProjects) {
        setPersistedProjectOnboarding('true')
        navigate(`/projects/add/`)
      } else if (projectOnBoarding) {
        setPersistedProjectOnboarding('false')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, projects])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {isLoading || !projects ? (
        <CardContainer>
          {[
            Array.from(Array(3)).map((_, index) => (
              <CardLoading key={`cardloading_${index}`} />
            )),
          ]}
        </CardContainer>
      ) : (
        <>
          <CardContainer>
            <ListCards projects={projects} />
          </CardContainer>
          {pageCount > 1 && <Pagination {...pagination} />}
        </>
      )}
    </>
  )
}

export default Summary
