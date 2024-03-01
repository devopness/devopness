import React, { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { isEmpty } from 'lodash'

import { useProfile } from 'src/app/redux/profile'
import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import EmptyData from 'src/components/EmptyData'
import Pagination from 'src/components/Pagination'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getMiniCardBackground } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProjects from 'src/services/hooks/projects'

interface ListCardsProps {
  projects: SdkModels.ProjectRelation[]
}

function ListCards({ projects }: ListCardsProps) {
  const { navigate } = useLocation()
  const { profile } = useProfile()

  const currentUser: SdkModels.User | null = profile.data

  const handleOpenProject = (projectId: number) => () => {
    const project = projects.find((element) => element.id === projectId)

    currentUser?.id === project?.created_by_user?.id
      ? navigate(`/projects/${projectId}/`)
      : navigate(`/projects/${projectId}/environments/`)
  }

  return (
    <React.Fragment>
      {projects.map((project: SdkModels.ProjectRelation, key: number) => (
        <Card
          id={`project_card_${key}`}
          key={project.name}
          title={project.name}
          subtitle={`Owner: ${project.created_by_user?.name}`}
          avatarWrapperBackgroundColor={getMiniCardBackground(key)}
          onClickView={handleOpenProject(project.id)}
          showViewButton
        />
      ))}
    </React.Fragment>
  )
}

function Summary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: projects,
    isLoading,
    pageCount,
  } = useBreadcrumbState(useProjects({ page: currentPage ?? undefined }))
  const fakeProjectsCards = [
    Array.from(Array(3)).map((_, index) => (
      <CardLoading key={`cardloading_${index}`} />
    )),
  ]

  useEffect(() => {
    if (pageCount) {
      setPageCount(pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pageCount,
  ])

  if (isLoading) return <CardContainer>{fakeProjectsCards}</CardContainer>
  if (isEmpty(projects))
    return <EmptyData image={getImageAssetURLFor('environments_module.svg')} />

  return (
    <>
      <CardContainer id="project-summary">
        <ListCards projects={projects} />
      </CardContainer>
      {pageCount > 1 && <Pagination {...pagination} />}
    </>
  )
}

export default Summary
