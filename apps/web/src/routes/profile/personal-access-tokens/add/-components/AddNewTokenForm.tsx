import { useNavigate } from '@tanstack/react-router'
import { TokenForm } from 'src/components/TokenForm'
import { useUserToken } from 'src/services/hooks/user'

function NewTokenForm() {
  const navigate = useNavigate()
  const { create, isMutating: isSubmitting } = useUserToken()

  return (
    <TokenForm
      kind="personal-access-token"
      mode="add"
      submit={(values, onSuccess, onError) =>
        create(
          {
            name: values.name ?? '',
            expiresAt: values.expiresAt,
          },
          onSuccess,
          onError
        )
      }
      isLoading={false}
      isSubmitting={isSubmitting}
      onCancel={() => navigate({ to: '/profile/personal-access-tokens' })}
    />
  )
}

export { NewTokenForm }
