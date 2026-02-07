import type { Metadata } from 'next'
import { ResourcesSummary } from 'src/components/ResourcesSummary'

export const metadata: Metadata = {
  title: 'Teams Invitations - Devopness',
  description: 'Manage your teams invitations on Devopness.',
}

export default function TeamsInvitationsPage() {
  return <ResourcesSummary resourceType="user-team-invitations" />
}
