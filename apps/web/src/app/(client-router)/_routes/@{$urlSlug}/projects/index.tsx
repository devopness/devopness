import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import CardGrid from 'src/components/CardGrid'
import { parseParams } from 'src/constants/params'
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

  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: projects,
    isLoading: isLoadingProjects,
    pageCount,
  } = useProjects({
    shouldFetch: true,
    ownerSlug: urlSlug,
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
    owner: project.organization?.name,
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
    <CardGrid
      resources={formattedProjects}
      resourceType="Project"
      onCreateResource={handleCreateResource}
      pageCount={pageCount}
      pagination={pagination}
    />
  )
}
