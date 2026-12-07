import { useOrganization } from 'src/services/hooks/organizations'
import useProfile from 'src/services/hooks/profile'

export function useIsOrganizationOwner(urlSlug?: string) {
  const {
    profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = useProfile({
    revalidateOnFocus: true,
  })

  const {
    data: organization,
    isLoading: isOrganizationLoading,
    isError: isOrganizationError,
  } = useOrganization(
    urlSlug
      ? {
          organizationId: urlSlug,
          options: {
            revalidateOnFocus: true,
          },
        }
      : undefined
  )

  const isError = isProfileError || isOrganizationError
  const isLoading = isProfileLoading || isOrganizationLoading

  const isOrganizationOwner =
    !!organization && !!profile && organization.owner?.id === profile.id

  return {
    data: isOrganizationOwner,
    isLoading,
    isError,
  }
}

export default useIsOrganizationOwner
