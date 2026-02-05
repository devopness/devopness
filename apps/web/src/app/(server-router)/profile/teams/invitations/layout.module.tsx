import { Suspense } from 'react'
import { ViewDetailsLoading } from 'src/components/ViewDetails/Loading'

function TeamsInvitationsLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<ViewDetailsLoading />}>{children}</Suspense>
}

export default TeamsInvitationsLayout
