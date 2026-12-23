import { useNavigate } from '@tanstack/react-router'
import { TokenForm } from 'src/components/TokenForm'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'

function ApiTokenRotateForm({
  projectId,
  tokenId,
}: {
  projectId: number
  tokenId: string
}) {
  const navigate = useNavigate()
  const {
    data: token,
    rotate,
    isLoading,
    isMutating: isSubmitting,
  } = useProjectAPIToken(projectId, tokenId)

  return (
    <TokenForm
      kind="project-api-token"
      mode="rotate"
      projectId={projectId}
      token={token}
      submit={(values, onSuccess, onError) =>
        rotate({ expiresAt: values.expiresAt }, onSuccess, onError)
      }
      isLoading={isLoading}
      isSubmitting={isSubmitting}
      onCancel={() =>
        navigate({
          to: '/projects/$projectId/api-tokens',
          params: { projectId },
        })
      }
    />
  )
}

export { ApiTokenRotateForm }
