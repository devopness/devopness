import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RunPipelineForm } from 'src/components/Pipelines/RunForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/@{$urlSlug}/credentials/$credentialId/$operationName/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug, credentialId, operationName } = Route.useParams()

    if (!isLoaded) return <LoadingForm />

    const resourceDetailsUrl = `/@${urlSlug}/credentials/${credentialId}`

    return (
      <RunPipelineForm
        resourceTypePlural="credentials"
        resourceId={credentialId}
        operationName={operationName}
        resourceDetailsUrl={resourceDetailsUrl}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Run Pipeline - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
