import React, { useEffect, useMemo } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'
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
  const { data: teamMembers, isLoading: isLoadingTeam } = useBreadcrumbState(
    useTeam(Number(teamId), {}, currentPage)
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
  const tableData = useMemo(
    () => teamMembers?.members?.data.map((member) => member.user) || [],
    [
      teamMembers?.members,
    ]
  )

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
  useEffect(() => {
    if (teamMembers?.members.pageCount) {
      setPageCount(teamMembers?.members.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    teamMembers?.members.pageCount,
  ])

  return (
    <ResourceSummaryTable
      resourceType="member"
      data={tableData}
      basePath={basePath}
      isLoading={isLoading}
      pagination={pagination}
      navigateCallback={navigateCallback}
    />
  )
}

export { TeamMemberSummary }
export type { TeamMemberData }
