import { createFileRoute, useNavigate } from '@tanstack/react-router'
import LoadStarship from 'src/app/_components/LoadStarship'
import CardGrid from 'src/components/CardGrid'
import usePagination from 'src/hooks/usePagination'
import { useAuth } from 'src/services/clerk/auth'
import { useProjects } from 'src/services/hooks/projects'

/**
 * Projects grid page size: 4 columns x 2 rows = 8 total cards
 * 7 project cards + 1 "Create Project" card = 8 total
 */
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
  const { isLoaded: isAuthInitialized } = useAuth()

  const navigate = useNavigate({
    from: '/projects/',
  })

  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: projects,
    isLoading: isLoadingProjects,
    pageCount,
  } = useProjects({
    shouldFetch: true,
    page: currentPage ?? 1,
    perPage: PROJECTS_PER_PAGE,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  if (!isAuthInitialized || isLoadingProjects) {
    return <LoadStarship />
  }

  const formattedProjects = projects.map((project) => ({
    name: project.name,
    owner: project.created_by_user?.name ?? project.owner?.name,
    createdAt: project.created_at,
    onClick: () =>
      navigate({
        to: '/projects/$projectId',
        params: { projectId: String(project.id) },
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
    <CardGrid
      resources={formattedProjects}
      resourceType="Project"
      onCreateResource={handleCreateResource}
      pageCount={pageCount}
      pagination={pagination}
    />
  )
}
