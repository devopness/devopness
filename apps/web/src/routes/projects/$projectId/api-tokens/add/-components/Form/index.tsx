import { useNavigate } from '@tanstack/react-router'
import { TokenForm } from 'src/components/TokenForm'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'

function ApiTokenForm({ projectId }: { projectId: number }) {
  const navigate = useNavigate()
  const { create, isMutating: isSubmitting } = useProjectAPIToken(projectId)

  return (
    <TokenForm
      kind="project-api-token"
      mode="add"
      projectId={projectId}
      submit={(values, onSuccess, onError) => {
        if (values.roleId === undefined) return
        create(
          {
            name: values.name ?? '',
            roleId: values.roleId,
            expiresAt: values.expiresAt,
          },
          onSuccess,
          onError
        )
      }}
      isLoading={false}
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

export { ApiTokenForm }
