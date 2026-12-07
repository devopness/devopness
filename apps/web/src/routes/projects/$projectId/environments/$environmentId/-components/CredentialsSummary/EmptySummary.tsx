import { EmptyPage } from '@components/ResourcesSummary/emptyPage'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'

type EmptySummaryProps = {
  url: string
}

export function EnvironmentCredentialsEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['credential']}
      title="No credentials linked to this environment yet"
      subtitle="Link credentials to this environment so resources can use them for authentication and authorization."
      description="To link credentials to your environment, click `LINK CREDENTIAL`."
      buttonProps={{
        icon: 'link',
        label: 'Link Credential',
        url,
      }}
    />
  )
}
