import { ViewDetailsLoading } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useAuth } from 'src/services/clerk/auth'
import { useCredentialSummary } from 'src/services/hooks/resourcesSummary/useCredentialSummary'

const headMetadata = {
  meta: [
    {
      title: 'Credentials List - Devopness',
      name: 'description',
      content: 'View the organization credentials.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/credentials/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug } = Route.useParams()
    const { isLoading: isLoadingPermissions, isUserAllowedTo } =
      useUserPermissions({
        organizationId: isLoaded ? urlSlug : undefined,
      })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    const {
      data,
      schema,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
    } = useCredentialSummary({
      organizationId: urlSlug,
    })

    return (
      <ResourcesSummary
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
        resourceType="credentials"
        emptyPageProps={{
          disabled:
            isLoadingPermissions || !isUserAllowedTo('credential:create'),
          disabledTooltip: `You don't have permission to create credentials.`,
        }}
      />
    )
  },
  head: () => headMetadata,
  params: { parse: parseParams },
})
