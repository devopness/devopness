import type { Metadata } from 'next'
import { ResourcesSummary } from 'src/pages/Resources/Summary'

export const metadata: Metadata = {
  title: 'Teams Invitations - Devopness',
  description: 'Manage your teams invitations on Devopness.',
}

export default function TeamsInvitationsPage() {
  return <ResourcesSummary resourceType="user-team-invitations" />
}
