import { useNavigate } from '@tanstack/react-router'
import { TokenForm } from 'src/components/TokenForm'
import { useUserToken } from 'src/services/hooks/user'

function PersonalAccessTokenRotateForm({
  personalAccessTokenId,
}: {
  personalAccessTokenId: string
}) {
  const navigate = useNavigate()
  const {
    data: token,
    rotate,
    isLoading,
    isMutating: isSubmitting,
  } = useUserToken(personalAccessTokenId)

  return (
    <TokenForm
      kind="personal-access-token"
      mode="rotate"
      token={token}
      submit={(values, onSuccess, onError) =>
        rotate({ expiresAt: values.expiresAt }, onSuccess, onError)
      }
      isLoading={isLoading}
      isSubmitting={isSubmitting}
      onCancel={() => navigate({ to: '/profile/personal-access-tokens' })}
    />
  )
}

export { PersonalAccessTokenRotateForm }
