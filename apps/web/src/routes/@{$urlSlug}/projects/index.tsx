import { LoadStarship, ResourceCardGrid } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ResourceViewToolbar } from 'src/app/_components/ResourceViewSwitcher'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import usePagination from 'src/hooks/usePagination'
import { useResourceViewMode } from 'src/hooks/useResourceViewMode'
import { useAuth } from 'src/services/clerk/auth'
import { useProjects } from 'src/services/hooks/projects'
import { useUserPermissions } from 'src/hooks/useUserPermissions'

import { OrganizationProjectsMobileCards } from './-components/ProjectsMobileCards'

/**
 * Projects grid page size: 4 columns x 2 rows = 8 total cards
 * 7 project cards + 1 "Create Project" card = 8 total
 */
const PROJECTS_PER_PAGE = 7

const headMetadata = {
  meta: [
    {
      title: 'Organization Projects List - Devopness',
      name: 'description',
      content: 'View all projects for this organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/projects/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded: isAuthInitialized } = useAuth()
  const { urlSlug } = Route.useParams()
  const isMobile = useMediaQuery('(max-width:600px)')
  const { isLoading: isLoadingPermissions, isUserAllowedTo } =
    useUserPermissions({ organizationId: urlSlug })

  const { view, setView } = useResourceViewMode({
    defaultView: 'grid',
    storageKey: 'organization-projects:view-mode',
  })

  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination()

  const isGridView = view === 'grid'

  const {
    data: projects,
    isLoading: isLoadingProjects,
    pageCount,
  } = useProjects(
    isGridView || isMobile
      ? {
          shouldFetch: true,
          ownerSlug: urlSlug,
          page: currentPage ?? 1,
          perPage: PROJECTS_PER_PAGE,
          options: {
            onSuccess: ({ pageCount }) => {
              setPageCount(pageCount)
            },
          },
        }
      : ({ shouldFetch: false } as const)
  )

  if (!isAuthInitialized || ((isGridView || isMobile) && isLoadingProjects)) {
    return <LoadStarship />
  }

  const createProjectDisabled =
    !isLoadingPermissions && !isUserAllowedTo('project:create')

  const createProjectDisabledTooltip =
    "You don't have permission to create projects."

  if (isMobile) {
    return (
      <OrganizationProjectsMobileCards
        projects={projects}
        isLoading={isLoadingProjects}
        pageCount={pageCount}
        pagination={pagination}
        urlSlug={urlSlug}
        disabledAdd={createProjectDisabled}
        disabledAddTooltip={createProjectDisabledTooltip}
      />
    )
  }

  const formattedProjects = projects.map((project) => ({
    name: project.name,
    createdAt: project.created_at,
    onClick: () =>
      navigate({
        to: '/projects/$projectId',
        params: { projectId: project.id },
      }),
    useDynamicColor: true,
  }))

  const handleCreateResource = () => {
    navigate({ to: '/@{$urlSlug}/projects/add', params: { urlSlug } })
  }

  return (
    <>
      <ResourceViewToolbar
        mode={view}
        onChange={setView}
      />

      {isGridView ? (
        <ResourceCardGrid
          resources={formattedProjects}
          resourceType="Project"
          createResourceDisabled={createProjectDisabled}
          createResourceDisabledReason={createProjectDisabledTooltip}
          onCreateResource={handleCreateResource}
          pageCount={pageCount}
          pagination={pagination}
        />
      ) : (
        <ResourcesSummary
          resourceType="projects"
          ownerSlug={urlSlug}
          perPage={PROJECTS_PER_PAGE}
          useDynamicColor
        />
      )}
    </>
  )
}
