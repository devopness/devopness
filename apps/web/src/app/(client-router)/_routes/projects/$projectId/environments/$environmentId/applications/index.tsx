import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useApplicationSummary } from 'src/services/hooks/resourcesSummary/useApplicationSummary'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    if (!isLoaded) return null

    const {
      data,
      schema,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
    } = useApplicationSummary({
      projectId,
      environmentId,
    })

    return (
      <ResourcesSummary
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount ?? 0}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
        resourceType="applications"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Applications - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
