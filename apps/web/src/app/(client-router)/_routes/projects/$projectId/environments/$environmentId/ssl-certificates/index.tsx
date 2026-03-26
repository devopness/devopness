import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useSslCertificateSummary } from 'src/services/hooks/resourcesSummary/useSslCertificateSummary'

const headMetadata = {
  meta: [
    {
      title: 'SSL Certificates List - Devopness',
      name: 'description',
      content: 'View your environment SSL certificates.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssl-certificates/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()
    const {
      data,
      schema,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
    } = useSslCertificateSummary({ projectId, environmentId })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        resourceType="ssl-certificates"
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
      />
    )
  },
  head: () => headMetadata,
})
