import { LoadStarship } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ResourceViewToolbar } from 'src/app/_components/ResourceViewSwitcher'
import CardGrid from 'src/components/CardGrid'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import usePagination from 'src/hooks/usePagination'
import { useResourceViewMode } from 'src/hooks/useResourceViewMode'
import { useAuth } from 'src/services/clerk/auth'
import { useProjects } from 'src/services/hooks/projects'

import { ProjectsMobileCards } from './-components/ProjectsMobileCards'

const PROJECTS_PER_PAGE = 7

const headMetadata = {
  meta: [
    {
      title: 'Projects List - Devopness',
      name: 'description',
      content: 'View your projects.',
    },
  ],
}

export const Route = createFileRoute('/projects/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { view, setView } = useResourceViewMode({
    defaultView: 'grid',
    storageKey: 'projects:view-mode',
  })
  const { isLoaded: isAuthInitialized } = useAuth()

  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination()

  const isGridView = view === 'grid'
  const isMobile = useMediaQuery('(max-width:600px)')

  const {
    data: projects,
    isLoading: isLoadingProjects,
    pageCount,
  } = useProjects(
    isGridView || isMobile
      ? {
          shouldFetch: true,
          page: currentPage ?? 1,
          perPage: PROJECTS_PER_PAGE,
          options: {
            onSuccess: ({ pageCount }) => {
              setPageCount(pageCount)
            },
          },
        }
      : // When in table view, skip fetching projects list for the grid.
        ({ shouldFetch: false } as const)
  )

  if (!isAuthInitialized || (isGridView && isLoadingProjects)) {
    return <LoadStarship />
  }

  if (isMobile) {
    return (
      <ProjectsMobileCards
        projects={projects}
        isLoading={isLoadingProjects}
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  const formattedProjects = projects.map((project) => ({
    name: project.name,
    organization: project.organization?.name,
    createdAt: project.created_at,
    onClick: () =>
      navigate({
        to: '/projects/$projectId',
        params: { projectId: project.id },
      }),
    useDynamicColor: true,
  }))

  // If user has no organizations, redirect to create organization first
  // Otherwise, allow creating projects
  const handleCreateResource = () => {
    // if (!ownerSlug) {
    //   navigate({ to: '/organizations/add' })
    // } else {
    navigate({ to: '/projects/add' })
    // }
  }

  return (
    <>
      <ResourceViewToolbar
        mode={view}
        onChange={setView}
      />

      {isGridView ? (
        <CardGrid
          resources={formattedProjects}
          resourceType="Project"
          onCreateResource={handleCreateResource}
          pageCount={pageCount}
          pagination={pagination}
        />
      ) : (
        <ResourcesSummary
          resourceType="projects"
          perPage={PROJECTS_PER_PAGE}
          useDynamicColor
        />
      )}
    </>
  )
}
