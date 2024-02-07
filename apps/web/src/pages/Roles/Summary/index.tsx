import React, { useEffect, useMemo } from 'react'

import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useRoles from 'src/services/hooks/roles'
import int from 'src/utils/int'

interface RoleSummaryParams {
  projectId: string
}

function RolesSummary() {
  const { projectId } = useParams<RoleSummaryParams>()
  const navigate = useNavigate()
  const { pagination, setPageCount } = usePagination()
  const {
    roles,
    isLoading: isLoadingRoles,
    pageCount,
  } = useBreadcrumbState(useRoles(parseInt(projectId)))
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
  const tableData = useMemo(
    () => roles?.data || [],
    [
      roles?.data,
    ]
  )
  const isLoading = isLoadingRoles || isLoadingProject || isLoadingProfile
  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    const detailsPath = path.join(basePath, String(rowData.id))
    const actionPathMapper: Record<typeof action, string> = {
      details: detailsPath,
      deploy: path.join(detailsPath, CrudPathDefault.deploy),
      manage: path.join(detailsPath, CrudPathDefault.manage),
      remove: path.join(detailsPath, CrudPathDefault.remove),
    }
    navigate(actionPathMapper[action], {
      state: {
        role: JSON.stringify(rowData),
      },
    })
  }

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate(path.join('/', 'projects', projectId, 'environments'))
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  useEffect(() => {
    if (pageCount) {
      setPageCount(pageCount)
    }
  }, [
    pageCount,
    setPageCount,
  ])

  return (
    <ResourceSummaryTable
      resourceType="role"
      data={tableData}
      basePath={basePath}
      isLoading={isLoading}
      pagination={pagination}
      pageCount={pageCount}
      navigateCallback={navigateCallback}
    />
  )
}

export { RolesSummary }
