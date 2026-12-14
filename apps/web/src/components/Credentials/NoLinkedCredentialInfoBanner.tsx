import React from 'react'
import { Alert } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'

type NoLinkedCredentialInfoBannerProps = {
  providerCode?: string
  providerName?: string
  organizationSlug?: string
  projectId: number
  environmentId: number
  resourceType: 'application' | 'server' | 'network'
  shouldShow: boolean
}

function NoLinkedCredentialInfoBanner({
  providerCode,
  providerName,
  organizationSlug,
  projectId,
  environmentId,
  resourceType,
  shouldShow,
}: NoLinkedCredentialInfoBannerProps) {
  const { pathname } = useLocation()

  if (!shouldShow || !providerCode || !providerName || !organizationSlug) {
    return null
  }

  const linkToAddCredential = `/@${organizationSlug}/credentials/add?provider=${providerCode}&returnTo=${encodeURIComponent(pathname)}`
  const linkToLinkCredential = `/projects/${projectId}/environments/${environmentId}/credentials/link?returnTo=${encodeURIComponent(pathname)}`

  const resourceAction = `create ${resourceType === 'application' ? 'an' : 'a'} ${resourceType}`

  return (
    <div
      style={{
        paddingTop: '0.5rem',
      }}
    >
      <Alert
        type="warning"
        noPadding
        canClose={false}
        alertDescription={
          <span
            style={{
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            No {providerName} credential is linked to this environment.{' '}
            <NavigationLink to={linkToAddCredential}>
              Create a new credential
            </NavigationLink>{' '}
            or{' '}
            <NavigationLink to={linkToLinkCredential}>
              link an existing one
            </NavigationLink>{' '}
            to continue.
          </span>
        }
      />
    </div>
  )
}

export default NoLinkedCredentialInfoBanner
