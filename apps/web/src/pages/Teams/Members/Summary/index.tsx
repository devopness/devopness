import React, { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeamMembers } from 'src/services/hooks/teamMember/teamMemberList'
import int from 'src/utils/int'

interface TeamMemberData extends SdkModels.Member {
  name: string
  email: string
  actions?: any
}

interface TeamMemberSummaryParams {
  teamId: string
  projectId: string
}

function TeamMemberSummary() {
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { teamId, projectId } = useParams<TeamMemberSummaryParams>()
  const {
    data: tableData,
    pageCount,
    isLoading: isLoadingTeam,
  } = useBreadcrumbState(
    useTeamMembers({
      teamId: int(teamId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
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

  const basePath = location.pathname
  const isLoading = isLoadingTeam || isLoadingProject || isLoadingProfile
  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    const detailsPath = path.join(basePath, String(rowData.id))
    const actionPathMapper: Record<typeof action, string> = {
      details: detailsPath,
      deploy: path.join(detailsPath, 'deploy'),
      manage: path.join(detailsPath, 'manage'),
      remove: path.join(detailsPath, 'remove'),
    }
    navigate(actionPathMapper[action], {
      state: {
        member: JSON.stringify(rowData),
      },
    })
  }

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
    <ResourceSummaryTable
      resourceType="member"
      data={tableData.map(({ user, ...rest }) => ({ ...user, ...rest }))}
      basePath={basePath}
      isLoading={isLoading}
      pagination={pagination}
      pageCount={pageCount}
      navigateCallback={navigateCallback}
    />
  )
}

export { TeamMemberSummary }
export type { TeamMemberData }
