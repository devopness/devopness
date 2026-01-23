'use client'

import PrivatePageLayout from 'src/_layouts/PrivatePageLayout'
import { useUser } from 'src/services/hooks/user/user'
import LoadStarship from '../_components/LoadStarship'

function ProfileLayout({ children }: { children: React.ReactNode }) {
  // TODO: Check if need to validate the user data every single time that the user reloads the page?
  // If not, we should move the user data validation to the server side or use a different approach like cookies or localStorage and set token expiration time.
  const TEN_MINUTES = 1000 * 60 * 10
  const { user } = useUser({
    refreshInterval: TEN_MINUTES,
  })

  if (!user) {
    return <LoadStarship />
  }

  return <PrivatePageLayout>{children}</PrivatePageLayout>
}

export default ProfileLayout
